import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  KeyRound,
  Palette,
  RotateCcw,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  AeroAuroraBackdrop,
  AeroBadge,
  AeroButton,
  AeroIcon,
  AeroInput,
  AeroTabs,
  AeroToggle,
  AeroWindow,
  type AeroLocale,
} from "../primitives";

type SwatchKey = "sky" | "twilight" | "sea" | "leaf" | "lime" | "sun" | "ruby" | "frost";

interface AeroSwatch {
  key: SwatchKey;
  zh: string;
  en: string;
  hex: string;
  rgb: [number, number, number];
}

const AERO_SWATCHES: AeroSwatch[] = [
  { key: "sky", zh: "晴空", en: "Sky", hex: "#5ba4e5", rgb: [91, 164, 229] },
  { key: "twilight", zh: "暮光", en: "Twilight", hex: "#3f6096", rgb: [63, 96, 150] },
  { key: "sea", zh: "海沫", en: "Sea", hex: "#3ea39d", rgb: [62, 163, 157] },
  { key: "leaf", zh: "林叶", en: "Leaf", hex: "#4a9c54", rgb: [74, 156, 84] },
  { key: "lime", zh: "青柠", en: "Lime", hex: "#82b538", rgb: [130, 181, 56] },
  { key: "sun", zh: "暖阳", en: "Sun", hex: "#d6982a", rgb: [214, 152, 42] },
  { key: "ruby", zh: "红宝石", en: "Ruby", hex: "#c92a22", rgb: [201, 42, 34] },
  { key: "frost", zh: "冰霜", en: "Frost", hex: "#9bb7ce", rgb: [155, 183, 206] },
];

function UacSecurityShield({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <clipPath id="w7a-uac-clip">
          <path d="M16 2.5 L27.5 6.8 V15.4 C27.5 22.8 22.5 27.6 16 29.8 C9.5 27.6 4.5 22.8 4.5 15.4 V6.8 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#w7a-uac-clip)">
        <rect x="4" y="2" width="12" height="14" fill="#1d74cc" />
        <rect x="16" y="2" width="12" height="14" fill="#f2bc2e" />
        <rect x="4" y="16" width="12" height="14" fill="#f2bc2e" />
        <rect x="16" y="16" width="12" height="14" fill="#1d74cc" />
        <path d="M4 14 C10 8, 22 8, 28 14 L28 2 L4 2 Z" fill="#ffffff" opacity="0.28" />
      </g>
      <path
        d="M16 2.5 L27.5 6.8 V15.4 C27.5 22.8 22.5 27.6 16 29.8 C9.5 27.6 4.5 22.8 4.5 15.4 V6.8 Z"
        fill="none"
        stroke="#0f3c6b"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export default function Win7AeroGlassAuthAndSettings({ locale = "zh" }: { locale?: AeroLocale }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<"uac" | "mixer">("uac");

  // UAC Elevation State
  const [adminUser, setAdminUser] = React.useState("LinXi");
  const [passcode, setPasscode] = React.useState("");
  const [showDetails, setShowDetails] = React.useState(false);
  const [errors, setErrors] = React.useState<{ adminUser?: string; passcode?: string }>({});
  const [elevated, setElevated] = React.useState(false);

  // Window Color & Appearance Mixer State
  const [swatchKey, setSwatchKey] = React.useState<SwatchKey>("sky");
  const [intensity, setIntensity] = React.useState(68);
  const [enableTransparency, setEnableTransparency] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const activeSwatch = AERO_SWATCHES.find((s) => s.key === swatchKey) ?? AERO_SWATCHES[0];
  const glassAlpha = enableTransparency ? +(0.32 + (intensity / 100) * 0.56).toFixed(2) : 0.96;
  const liveFrameTint = `rgba(${activeSwatch.rgb[0]}, ${activeSwatch.rgb[1]}, ${activeSwatch.rgb[2]}, ${glassAlpha})`;

  function handleAuthorize(e: React.FormEvent) {
    e.preventDefault();
    const next: { adminUser?: string; passcode?: string } = {};
    if (adminUser.trim().length < 2) {
      next.adminUser = isZh
        ? "请输入有效的本地管理员账户名。"
        : "Enter a valid local administrator name.";
    }
    if (passcode.trim().length < 6) {
      next.passcode = isZh
        ? "管理员口令至少为 6 位字符，可点击“填入演示凭据”。"
        : "Passcode must be at least 6 characters, or click Fill Demo Credentials.";
    }
    setErrors(next);
    setElevated(Object.keys(next).length === 0);
  }

  function handleAutofill() {
    setAdminUser("LinXi");
    setPasscode("Aero2009!");
    setErrors({});
  }

  function handleTriggerInvalid() {
    setAdminUser("");
    setPasscode("123");
    setElevated(false);
    setErrors({
      adminUser: isZh
        ? "请输入有效的本地管理员账户名。"
        : "Enter a valid local administrator name.",
      passcode: isZh
        ? "口令长度不足：需要至少 6 位管理员凭据。"
        : "Passcode too short: at least 6 characters required.",
    });
  }

  return (
    <div className="w7a-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1140px] px-3 py-4 sm:px-6 sm:py-6">
        <div
          style={{ borderColor: "var(--w7a-glass-border)" }}
          className="relative overflow-hidden rounded-[8px] border p-3 shadow-xl sm:p-5"
        >
          <div className="absolute inset-0">
            <AeroAuroraBackdrop />
          </div>

          <div className="relative z-10">
            <AeroWindow
              title={
                section === "uac"
                  ? isZh
                    ? "用户账户控制 — Prism Codec Suite 7.2"
                    : "User Account Control — Prism Codec Suite 7.2"
                  : isZh
                    ? "窗口颜色和外观 — 玻璃调色台"
                    : "Window Color and Appearance — Aero Glass Mixer"
              }
              glassTint={section === "mixer" ? liveFrameTint : undefined}
              enableBlur={section === "mixer" ? enableTransparency : true}
              onMinimize={() => setSavedNotice(null)}
              onMaximize={() => setSection((s) => (s === "uac" ? "mixer" : "uac"))}
              onClose={() => {
                setElevated(false);
                setErrors({});
                setSavedNotice(null);
              }}
              statusLeft={
                section === "uac"
                  ? elevated
                    ? isZh
                      ? "安装程序已获取管理员权限 · Prism Codec Suite 7.2 就绪"
                      : "Administrator elevation granted · Prism Codec Suite 7.2 ready"
                    : isZh
                      ? "安全桌面提示 · 请确认发布者并输入管理员凭据"
                      : "Secure desktop prompt · Verify publisher and confirm credentials"
                  : isZh
                    ? `当前配色：${activeSwatch.zh} · 强度 ${intensity}% · 透明模糊：${enableTransparency ? "开启" : "关闭"}`
                    : `Color: ${activeSwatch.en} · Intensity ${intensity}% · Transparency: ${enableTransparency ? "On" : "Off"}`
              }
              statusRight={section === "uac" ? "UAC · VERIFIED" : activeSwatch.hex.toUpperCase()}
            >
              <div className="space-y-5 p-4 sm:p-5">
                <AeroTabs
                  value={section}
                  onChange={setSection}
                  options={[
                    {
                      value: "uac",
                      label: isZh ? "UAC 提权验证" : "UAC Elevation",
                      icon: KeyRound,
                    },
                    {
                      value: "mixer",
                      label: isZh ? "窗口颜色和外观" : "Window Color & Appearance",
                      icon: Palette,
                    },
                  ]}
                />

                {section === "uac" ? (
                  <form
                    onSubmit={handleAuthorize}
                    className="grid grid-cols-1 gap-5 lg:grid-cols-12"
                  >
                    {/* Left: Authentic UAC Installer Prompt + Credential Inputs */}
                    <div className="min-w-0 space-y-4 lg:col-span-7">
                      {/* Classic Blue-Gold UAC Header Strip */}
                      <div
                        style={{
                          borderColor: "var(--w7a-accent)",
                          backgroundColor: "var(--w7a-accent-soft)",
                        }}
                        className="flex items-start gap-3 rounded-[4px] border p-3.5"
                      >
                        <UacSecurityShield className="h-9 w-9" />
                        <div className="min-w-0">
                          <h2 className="text-sm font-bold text-[var(--w7a-accent-text)]">
                            {isZh
                              ? "是否允许以下程序对此计算机进行更改？"
                              : "Do you want to allow the following program to make changes to this computer?"}
                          </h2>
                          <div className="mt-1.5 space-y-0.5 text-xs text-[var(--w7a-ink-secondary)]">
                            <div>
                              <span className="text-[var(--w7a-ink-muted)]">
                                {isZh ? "程序名称：" : "Program name: "}
                              </span>
                              <strong className="text-[var(--w7a-ink)]">
                                Prism Codec Suite 7.2 Setup
                              </strong>
                            </div>
                            <div>
                              <span className="text-[var(--w7a-ink-muted)]">
                                {isZh ? "已验证的发布者：" : "Verified publisher: "}
                              </span>
                              <strong className="text-[var(--w7a-ink)]">
                                Northstar Multimedia Labs
                              </strong>
                            </div>
                            <div>
                              <span className="text-[var(--w7a-ink-muted)]">
                                {isZh ? "文件来源：" : "File origin: "}
                              </span>
                              <span>
                                {isZh ? "此计算机上的硬盘" : "Hard drive on this computer"}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setShowDetails((v) => !v)}
                            className="mt-2 inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[var(--w7a-accent-text)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                          >
                            <AeroIcon icon={showDetails ? ChevronDown : ChevronRight} size="xs" />
                            <span>
                              {showDetails
                                ? isZh
                                  ? "隐藏详细信息"
                                  : "Hide details"
                                : isZh
                                  ? "显示详细信息"
                                  : "Show details"}
                            </span>
                          </button>

                          {showDetails ? (
                            <div
                              style={{
                                borderColor: "var(--w7a-rule)",
                                backgroundColor: "var(--w7a-bg-client)",
                              }}
                              className="w7a-mono mt-2 space-y-1 rounded-[3px] border p-2.5 text-[10.5px] text-[var(--w7a-ink-secondary)]"
                            >
                              <div className="truncate">
                                &quot;C:\Users\LinXi\Downloads\setup_prism_codec_72.exe&quot;
                                /install
                              </div>
                              <div>SHA-1: 4E8C-9A21-77D4-B03F · Signed 2009-10-14</div>
                            </div>
                          ) : null}
                        </div>
                      </div>

                      {/* Administrator Passcode Verification */}
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <AeroInput
                          label={isZh ? "管理员账户" : "Administrator Account"}
                          value={adminUser}
                          onChange={(e) => setAdminUser(e.target.value)}
                          error={errors.adminUser}
                          placeholder="LinXi"
                        />
                        <AeroInput
                          label={isZh ? "管理员口令" : "Administrator Passcode"}
                          type="password"
                          value={passcode}
                          onChange={(e) => setPasscode(e.target.value)}
                          error={errors.passcode}
                          placeholder={isZh ? "请输入口令..." : "Enter passcode..."}
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <AeroButton type="submit" variant="primary">
                          <span>{isZh ? "是 (Y) · 允许安装" : "Yes · Allow Installer"}</span>
                        </AeroButton>
                        <AeroButton variant="default" onClick={handleAutofill}>
                          <AeroIcon icon={Sparkles} size="xs" />
                          <span>{isZh ? "填入演示凭据" : "Fill Demo Credentials"}</span>
                        </AeroButton>
                        <AeroButton variant="default" onClick={handleTriggerInvalid}>
                          <span>{isZh ? "测试无效输入" : "Test Invalid Input"}</span>
                        </AeroButton>
                      </div>
                    </div>

                    {/* Right: Elevation Status & Quick Switch */}
                    <div
                      style={{
                        borderColor: "var(--w7a-rule)",
                        backgroundColor: "var(--w7a-bg-surface)",
                      }}
                      className="flex min-w-0 flex-col justify-between space-y-4 rounded-[5px] border p-4 lg:col-span-5"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[var(--w7a-ink)]">
                            {isZh ? "安装程序权限状态" : "Installer Elevation Status"}
                          </span>
                          <AeroBadge tone={elevated ? "emerald" : "amber"}>
                            {elevated
                              ? isZh
                                ? "已提权"
                                : "ELEVATED"
                              : isZh
                                ? "等待批准"
                                : "AWAITING"}
                          </AeroBadge>
                        </div>

                        {elevated ? (
                          <div
                            style={{
                              borderColor: "var(--w7a-emerald)",
                              backgroundColor: "var(--w7a-emerald-soft)",
                            }}
                            className="flex items-start gap-2 rounded-[4px] border p-3 text-xs text-[var(--w7a-emerald-text)]"
                          >
                            <AeroIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                            <div>
                              <div className="font-bold">
                                {isZh
                                  ? "已批准 Prism Codec Suite 7.2 安装"
                                  : "Prism Codec Suite 7.2 Approved"}
                              </div>
                              <p className="mt-1 text-[11px]">
                                {isZh
                                  ? "数字签名验证通过，解码器组件与视频缩略图扩展已写入系统目录。"
                                  : "Digital signature verified. DirectShow codecs and Explorer thumbnails are ready."}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2 text-xs leading-relaxed text-[var(--w7a-ink-secondary)]">
                            <p>
                              {isZh
                                ? "点击“填入演示凭据”可快速填充本地管理员密码并验证提权流程，或点击“测试无效输入”查看实时表单错误提示。"
                                : "Click Fill Demo Credentials to populate a valid administrator passcode, or Test Invalid Input to inspect live field validation."}
                            </p>
                            <div
                              style={{
                                borderColor: "var(--w7a-rule)",
                                backgroundColor: "var(--w7a-bg-client)",
                              }}
                              className="w7a-mono rounded-[3px] border p-2.5 text-[11px] text-[var(--w7a-ink-muted)]"
                            >
                              <div>Account: LinXi (Administrators)</div>
                              <div>Package: setup_prism_codec_72.exe</div>
                            </div>
                          </div>
                        )}
                      </div>

                      <AeroButton
                        size="sm"
                        variant="default"
                        onClick={() => setSection("mixer")}
                        className="w-full"
                      >
                        <AeroIcon icon={Palette} size="xs" />
                        <span>
                          {isZh ? "前往窗口颜色和外观调色台" : "Open Window Color & Appearance"}
                        </span>
                      </AeroButton>
                    </div>
                  </form>
                ) : (
                  /* Window Color and Appearance Mixer (8 Classic Swatches + Intensity + Transparency + Live Preview) */
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="min-w-0 space-y-4 lg:col-span-7">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[var(--w7a-ink)]">
                          {isZh
                            ? "更改窗口边框、开始菜单和任务栏的颜色"
                            : "Change the color of your window borders, Start menu, and taskbar"}
                        </span>
                        <span className="w7a-mono text-[11px] font-semibold text-[var(--w7a-accent-text)]">
                          {isZh ? activeSwatch.zh : activeSwatch.en}
                        </span>
                      </div>

                      {/* 8 Classic Aero Glass Swatches */}
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {AERO_SWATCHES.map((sw) => {
                          const active = swatchKey === sw.key;
                          return (
                            <button
                              key={sw.key}
                              type="button"
                              onClick={() => {
                                setSwatchKey(sw.key);
                                setSavedNotice(null);
                              }}
                              aria-pressed={active}
                              style={{
                                borderColor: active
                                  ? "var(--w7a-accent)"
                                  : "var(--w7a-rule-strong)",
                                backgroundColor: active
                                  ? "var(--w7a-accent-soft)"
                                  : "var(--w7a-bg-surface)",
                              }}
                              className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[4px] border p-2 text-center transition-colors hover:border-[var(--w7a-accent)] focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                            >
                              <span
                                style={{
                                  backgroundColor: sw.hex,
                                  backgroundImage:
                                    "linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.12) 48%, rgba(0,0,0,0.08) 52%, rgba(255,255,255,0.22) 100%)",
                                }}
                                className="h-8 w-full rounded-[3px] border border-white/75 shadow-xs"
                              />
                              <span className="text-xs font-semibold text-[var(--w7a-ink)]">
                                {isZh ? sw.zh : sw.en}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Enable Transparency + Color Intensity Slider */}
                      <div
                        style={{
                          borderColor: "var(--w7a-rule)",
                          backgroundColor: "var(--w7a-bg-surface)",
                        }}
                        className="space-y-3.5 rounded-[5px] border p-4"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <label
                            htmlFor="w7a-transparency-toggle"
                            className="text-xs font-semibold text-[var(--w7a-ink)]"
                          >
                            {isZh ? "启用透明效果 (Enable transparency)" : "Enable transparency"}
                          </label>
                          <div id="w7a-transparency-toggle">
                            <AeroToggle
                              checked={enableTransparency}
                              onChange={(v) => {
                                setEnableTransparency(v);
                                setSavedNotice(null);
                              }}
                              ariaLabel={isZh ? "启用透明效果" : "Enable transparency"}
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5 border-t border-[var(--w7a-rule)] pt-3">
                          <div className="flex items-center justify-between text-xs">
                            <label
                              htmlFor="w7a-intensity-slider"
                              className="inline-flex items-center gap-1.5 font-semibold text-[var(--w7a-ink)]"
                            >
                              <AeroIcon
                                icon={Sliders}
                                size="xs"
                                className="text-[var(--w7a-accent-text)]"
                              />
                              <span>{isZh ? "颜色浓度 (Color intensity)" : "Color intensity"}</span>
                            </label>
                            <span className="w7a-mono font-semibold text-[var(--w7a-accent-text)]">
                              {intensity}%
                            </span>
                          </div>
                          <input
                            id="w7a-intensity-slider"
                            type="range"
                            min={10}
                            max={100}
                            value={intensity}
                            onChange={(e) => {
                              setIntensity(Number(e.target.value));
                              setSavedNotice(null);
                            }}
                            className="h-2 w-full cursor-pointer accent-[#0c5ea8]"
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <AeroButton
                            size="sm"
                            variant="primary"
                            onClick={() =>
                              setSavedNotice(
                                isZh
                                  ? `已保存“${activeSwatch.zh}”玻璃外观（浓度 ${intensity}%）。`
                                  : `Saved "${activeSwatch.en}" glass appearance (${intensity}% intensity).`
                              )
                            }
                          >
                            <span>{isZh ? "保存修改" : "Save changes"}</span>
                          </AeroButton>
                          <AeroButton
                            size="sm"
                            onClick={() => {
                              setSwatchKey("sky");
                              setIntensity(68);
                              setEnableTransparency(true);
                              setSavedNotice(
                                isZh ? "已恢复默认晴空玻璃外观。" : "Restored default Sky glass."
                              );
                            }}
                          >
                            <AeroIcon icon={RotateCcw} size="xs" />
                            <span>{isZh ? "恢复默认" : "Reset"}</span>
                          </AeroButton>
                        </div>

                        {savedNotice ? (
                          <div className="text-xs font-medium text-[var(--w7a-emerald-text)]">
                            {savedNotice}
                          </div>
                        ) : null}
                      </div>
                    </div>

                    {/* Right: Live Glossy Aero Glass Window Preview Over Aurora Wallpaper */}
                    <div className="min-w-0 space-y-2.5 lg:col-span-5">
                      <div className="text-xs font-bold text-[var(--w7a-ink)]">
                        {isZh ? "实时玻璃边框预览" : "Live Aero Glass Preview"}
                      </div>
                      <div
                        style={{ borderColor: "var(--w7a-glass-border)" }}
                        className="relative overflow-hidden rounded-[6px] border p-4 shadow-md"
                      >
                        <div className="absolute inset-0">
                          <AeroAuroraBackdrop />
                        </div>

                        <div className="relative z-10">
                          <AeroWindow
                            title={isZh ? "记事本 — 玻璃实时预览" : "Notepad — Live Glass Preview"}
                            glassTint={liveFrameTint}
                            enableBlur={enableTransparency}
                            onMinimize={() => setIntensity((v) => Math.max(10, v - 15))}
                            onMaximize={() => setIntensity((v) => Math.min(100, v + 15))}
                            onClose={() => setSwatchKey("sky")}
                            statusLeft={isZh ? activeSwatch.zh : activeSwatch.en}
                            statusRight={`${intensity}%`}
                          >
                            <div className="space-y-2.5 p-3.5 text-xs">
                              <div className="font-bold text-[var(--w7a-ink)]">
                                {isZh ? "曲面玻璃高光预览" : "Specular Glass Preview"}
                              </div>
                              <p className="leading-relaxed text-[var(--w7a-ink-secondary)]">
                                {isZh
                                  ? "调整左侧八种经典色板、颜色浓度滑块与透明模糊开关，可即时观察窗框折射与红宝石关闭键效果。"
                                  : "Pick any of the 8 classic glass tints, slide color intensity, or toggle transparency to watch the frame respond live."}
                              </p>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <AeroBadge tone="accent">
                                  {activeSwatch.hex.toUpperCase()}
                                </AeroBadge>
                                <AeroBadge tone={enableTransparency ? "emerald" : "neutral"}>
                                  {enableTransparency
                                    ? isZh
                                      ? "玻璃透明开启"
                                      : "Glass Blur On"
                                    : isZh
                                      ? "纯色不透明"
                                      : "Opaque Chrome"}
                                </AeroBadge>
                              </div>
                            </div>
                          </AeroWindow>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </AeroWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
