import { CheckCircle2, KeyRound, Palette, ShieldAlert, Sliders } from "lucide-react";
import * as React from "react";
import {
  AeroBadge,
  AeroButton,
  AeroIcon,
  AeroInput,
  AeroTabs,
  AeroToggle,
  AeroWindow,
  type AeroLocale,
} from "../primitives";

type TintPreset = "sky" | "slate" | "frost" | "ruby";

const TINT_PRESETS: Record<
  TintPreset,
  { labelZh: string; labelEn: string; swatch: string; frameTint: string }
> = {
  sky: {
    labelZh: "晴空天蓝",
    labelEn: "Sky Aurora",
    swatch: "#5ba4e5",
    frameTint: "rgba(148, 198, 240, 0.78)",
  },
  slate: {
    labelZh: "午夜石墨",
    labelEn: "Graphite Slate",
    swatch: "#354e69",
    frameTint: "rgba(56, 82, 110, 0.8)",
  },
  frost: {
    labelZh: "冰晶霜白",
    labelEn: "Crystal Frost",
    swatch: "#8fb9d6",
    frameTint: "rgba(182, 212, 232, 0.82)",
  },
  ruby: {
    labelZh: "红宝石绯",
    labelEn: "Ruby Tint",
    swatch: "#b83a34",
    frameTint: "rgba(196, 86, 80, 0.72)",
  },
};

export default function Win7AeroGlassAuthAndSettings({ locale = "zh" }: { locale?: AeroLocale }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<"uac" | "mixer">("uac");

  // UAC Elevation Auth State
  const [account, setAccount] = React.useState("lin.xi@prismglass.local");
  const [tokenCode, setTokenCode] = React.useState("PRISM-2009-GLASS");
  const [password, setPassword] = React.useState("AeroChrome#7");
  const [errors, setErrors] = React.useState<{
    account?: string;
    token?: string;
    password?: string;
  }>({});
  const [elevated, setElevated] = React.useState(false);

  // Glass Mixer State
  const [tint, setTint] = React.useState<TintPreset>("sky");
  const [enableBlur, setEnableBlur] = React.useState(true);
  const [aeroSnap, setAeroSnap] = React.useState(true);
  const [showAeroPeek, setShowAeroPeek] = React.useState(true);

  function handleAuthorize(e: React.FormEvent) {
    e.preventDefault();
    const next: { account?: string; token?: string; password?: string } = {};
    if (!account.includes("@")) {
      next.account = isZh ? "请输入有效的域账户邮箱。" : "Enter a valid workstation account email.";
    }
    if (!/^PRISM-[A-Z0-9-]+$/i.test(tokenCode.trim())) {
      next.token = isZh
        ? "授权令牌须以 PRISM- 开头（例如 PRISM-2009-GLASS）。"
        : "License key must start with PRISM- (e.g. PRISM-2009-GLASS).";
    }
    if (password.length < 8) {
      next.password = isZh
        ? "管理员密码至少需要 8 位字符。"
        : "Administrator passphrase must be >= 8 characters.";
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setElevated(true);
    } else {
      setElevated(false);
    }
  }

  return (
    <div className="w7a-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1080px] px-4 py-6 sm:px-8 sm:py-8">
        <AeroWindow
          title={
            isZh
              ? "用户账户控制 (UAC) 与玻璃外观调色台"
              : "User Account Control & Aero Glass Personalization"
          }
          glassTint={section === "mixer" ? TINT_PRESETS[tint].frameTint : undefined}
          statusLeft={
            elevated
              ? isZh
                ? "管理员会话已提权 · 可写入 DWM 玻璃配置"
                : "Administrator session elevated · DWM write enabled"
              : isZh
                ? "标准用户上下文 · 修改玻璃参数前请完成 UAC 校验"
                : "Standard user context · Complete UAC validation to persist changes"
          }
          statusRight={`TINT: ${tint.toUpperCase()}`}
        >
          <div className="space-y-5 p-5">
            <AeroTabs
              value={section}
              onChange={setSection}
              options={[
                { value: "uac", label: isZh ? "UAC 提权认证" : "UAC Elevation", icon: KeyRound },
                {
                  value: "mixer",
                  label: isZh ? "玻璃颜色与透明度" : "Window Color & Glass",
                  icon: Palette,
                },
              ]}
            />

            {section === "uac" ? (
              <form onSubmit={handleAuthorize} className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--w7a-amber)",
                      backgroundColor: "var(--w7a-amber-soft)",
                    }}
                    className="flex items-start gap-2.5 rounded-[4px] border p-3 text-xs"
                  >
                    <AeroIcon
                      icon={ShieldAlert}
                      size="sm"
                      className="mt-0.5 text-[var(--w7a-amber-text)]"
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-[var(--w7a-amber-text)]">
                        {isZh
                          ? "是否允许桌面合成配置器更改此工作站的外观？"
                          : "Allow Desktop Window Manager Configurator to update visual themes?"}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--w7a-ink-secondary)]">
                        {isZh
                          ? "验证发布者：PrismGlass 7 Clean-Room Desktop Studio"
                          : "Verified publisher: PrismGlass 7 Clean-Room Desktop Studio"}
                      </div>
                    </div>
                  </div>

                  <AeroInput
                    label={isZh ? "管理员账户" : "Administrator Account"}
                    value={account}
                    onChange={(e) => setAccount(e.target.value)}
                    error={errors.account}
                  />
                  <AeroInput
                    label={isZh ? "工作站授权码 (PRISM-*)" : "Workstation Key (PRISM-*)"}
                    value={tokenCode}
                    onChange={(e) => setTokenCode(e.target.value)}
                    mono
                    error={errors.token}
                  />
                  <AeroInput
                    label={isZh ? "密码" : "Passphrase"}
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    error={errors.password}
                  />

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <AeroButton type="submit" variant="primary">
                      <span>{isZh ? "是 (Y) · 验证并提权" : "Yes · Elevate Session"}</span>
                    </AeroButton>
                    <AeroButton
                      variant="default"
                      onClick={() => {
                        setAccount("invalid-user");
                        setTokenCode("BAD");
                        setPassword("123");
                        setElevated(false);
                      }}
                    >
                      <span>{isZh ? "填入错误态测试" : "Trigger Error States"}</span>
                    </AeroButton>
                  </div>
                </div>

                <div
                  style={{
                    borderColor: "var(--w7a-rule)",
                    backgroundColor: "var(--w7a-bg-surface)",
                  }}
                  className="min-w-0 space-y-3 rounded-[5px] border p-4 lg:col-span-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--w7a-ink)]">
                      {isZh ? "安全令牌状态" : "Elevation Token Status"}
                    </span>
                    <AeroBadge tone={elevated ? "emerald" : "neutral"}>
                      {elevated ? (isZh ? "已授权" : "ELEVATED") : isZh ? "待验证" : "PENDING"}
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
                      <span>
                        {isZh
                          ? "凭据已通过校验，现在可切换至“玻璃颜色与透明度”标签自由微调折射色。"
                          : "Credentials verified. Switch to Window Color & Glass to tune refractive tints live."}
                      </span>
                    </div>
                  ) : (
                    <p className="text-xs leading-relaxed text-[var(--w7a-ink-secondary)]">
                      {isZh
                        ? '所有输入框均遵循无障碍错误边界（aria-invalid + role="alert"），并严格使用双极语义色阶。'
                        : 'Every credential field uses accessible alert boundaries (aria-invalid + role="alert") with dual-polarity AA tokens.'}
                    </p>
                  )}
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-7">
                  <div className="text-xs font-bold text-[var(--w7a-ink)]">
                    {isZh ? "选择窗口玻璃折射色调" : "Select Window Border Glass Tint"}
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {(Object.keys(TINT_PRESETS) as TintPreset[]).map((key) => {
                      const preset = TINT_PRESETS[key];
                      const active = tint === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setTint(key)}
                          style={{
                            borderColor: active ? "var(--w7a-accent)" : "var(--w7a-rule-strong)",
                            backgroundColor: active
                              ? "var(--w7a-accent-soft)"
                              : "var(--w7a-bg-surface)",
                          }}
                          className="flex cursor-pointer flex-col items-center gap-2 rounded-[4px] border p-3 text-center focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                        >
                          <span
                            style={{ backgroundColor: preset.swatch }}
                            className="h-7 w-full rounded-[3px] border border-white/60 shadow-inner"
                          />
                          <span className="text-xs font-semibold text-[var(--w7a-ink)]">
                            {isZh ? preset.labelZh : preset.labelEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div
                    style={{
                      borderColor: "var(--w7a-rule)",
                      backgroundColor: "var(--w7a-bg-surface)",
                    }}
                    className="divide-y divide-[var(--w7a-rule)] rounded-[4px] border"
                  >
                    {[
                      {
                        label: isZh
                          ? "启用透明折射模糊 (Enable Transparency)"
                          : "Enable Transparency",
                        checked: enableBlur,
                        onChange: setEnableBlur,
                      },
                      {
                        label: isZh ? "Aero Snap 贴边分屏" : "Aero Snap Window Docking",
                        checked: aeroSnap,
                        onChange: setAeroSnap,
                      },
                      {
                        label: isZh ? "任务栏末端 Aero Peek 透视桌面" : "Aero Peek Desktop Preview",
                        checked: showAeroPeek,
                        onChange: setShowAeroPeek,
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                      >
                        <span className="font-medium text-[var(--w7a-ink)]">{row.label}</span>
                        <AeroToggle
                          checked={row.checked}
                          onChange={row.onChange}
                          ariaLabel={row.label}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    borderColor: "var(--w7a-rule)",
                    backgroundColor: "var(--w7a-bg-surface)",
                  }}
                  className="min-w-0 space-y-3 rounded-[5px] border p-4 lg:col-span-5"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--w7a-ink)]">
                    <AeroIcon icon={Sliders} size="xs" className="text-[var(--w7a-accent-text)]" />
                    <span>{isZh ? "实时合成器参数" : "Live Compositor Summary"}</span>
                  </div>
                  <div className="w7a-mono space-y-1.5 text-[11px] text-[var(--w7a-ink-secondary)]">
                    <div>
                      tint = <span className="text-[var(--w7a-accent-text)]">{tint}</span>
                    </div>
                    <div>
                      backdrop_blur ={" "}
                      <span className="text-[var(--w7a-emerald-text)]">
                        {enableBlur ? "12px" : "0px"}
                      </span>
                    </div>
                    <div>aero_snap = {String(aeroSnap)}</div>
                    <div>aero_peek = {String(showAeroPeek)}</div>
                  </div>
                  <AeroButton
                    size="sm"
                    variant="primary"
                    onClick={() => setTint("sky")}
                    className="w-full"
                  >
                    <span>{isZh ? "恢复默认晴空玻璃" : "Restore Sky Aurora Default"}</span>
                  </AeroButton>
                </div>
              </div>
            )}
          </div>
        </AeroWindow>
      </div>
    </div>
  );
}
