import { CheckCircle2, KeyRound, Sliders } from "lucide-react";
import * as React from "react";
import {
  AuraGridMark,
  PrimeButton,
  PrimeCard,
  PrimeInput,
  PrimeMessage,
  PrimeSwitch,
  PrimeTabs,
  PrimeTag,
} from "../primitives";

export default function PrimeVueAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("admin@auragrid.example");
  const [token, setToken] = React.useState("aura_live_9402");
  const [signedIn, setSignedIn] = React.useState(false);

  const [basePreset, setBasePreset] = React.useState<"Aura" | "Lara" | "Nora">("Aura");
  const [surfacePreset, setSurfacePreset] = React.useState<"slate" | "zinc">("slate");
  const [cssLayer, setCssLayer] = React.useState(true);
  const [ripple, setRipple] = React.useState(true);
  const [unstyledMode, setUnstyledMode] = React.useState(false);

  const emailError =
    !email.includes("@") || !email.includes(".")
      ? isZh
        ? "请输入有效的企业操作员邮箱。"
        : "Enter a valid workspace operator email."
      : undefined;

  const tokenError =
    token.trim().length < 8
      ? isZh
        ? "工作台密钥长度需至少 8 位。"
        : "Workspace token must be at least 8 characters."
      : undefined;

  const presetCode = `import ${basePreset} from "@primeuix/themes/${basePreset.toLowerCase()}";

app.use(PrimeVue, {
  ripple: ${ripple},
  unstyled: ${unstyledMode},
  theme: {
    preset: definePreset(${basePreset}, { semantic: { surface: "${surfacePreset}" } }),
    options: {
      prefix: "p",
      darkModeSelector: ".dark",
      cssLayer: ${cssLayer}
    }
  }
});`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailError && !tokenError) setSignedIn(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--prv-bg)",
        color: "var(--prv-ink)",
        fontFamily: "var(--prv-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Operator Sign-in */}
          <div className="min-w-0 lg:col-span-5">
            <PrimeCard
              title={isZh ? "AuraGrid 操作员鉴权" : "AuraGrid Operator Sign-In"}
              subtitle={
                isZh
                  ? "验证企业工作台身份以发布主题配置"
                  : "Authenticate to publish Aura theme presets"
              }
            >
              <form onSubmit={handleSubmit} className="space-y-4 p-5">
                <div className="flex items-center gap-3">
                  <AuraGridMark className="h-9 w-9" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold">AuraGrid Enterprise</div>
                    <div style={{ color: "var(--prv-ink-muted)" }} className="text-xs">
                      {isZh ? "PrimeVue v4 Aura 主题工作台" : "PrimeVue v4 Aura Theme Studio"}
                    </div>
                  </div>
                </div>

                <PrimeInput
                  type="email"
                  label={isZh ? "企业邮箱" : "Operator Email"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSignedIn(false);
                  }}
                  error={emailError}
                />

                <PrimeInput
                  label={isZh ? "工作台发布密钥" : "Workspace Publish Token"}
                  value={token}
                  onChange={(e) => {
                    setToken(e.target.value);
                    setSignedIn(false);
                  }}
                  error={tokenError}
                />

                {signedIn && !emailError && !tokenError && (
                  <PrimeMessage severity="success" title={isZh ? "身份校验成功" : "Session Active"}>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="shrink-0" />
                      {isZh
                        ? `欢迎回来，${email}（Aura 预设发布权限已激活）。`
                        : `Authenticated ${email} with Aura preset publish scope.`}
                    </span>
                  </PrimeMessage>
                )}

                <PrimeButton
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full"
                  disabled={Boolean(emailError || tokenError)}
                >
                  <KeyRound size={14} />
                  <span>{isZh ? "验证并登录控制台" : "Sign In to Console"}</span>
                </PrimeButton>
              </form>
            </PrimeCard>
          </div>

          {/* Right: definePreset(Aura) Configurator */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <PrimeCard
              title={isZh ? "definePreset(Aura) 主题配置器" : "definePreset(Aura) Configurator"}
              action={
                <PrimeTag severity="success">
                  <Sliders size={11} />
                  <span>v4.3 MIT</span>
                </PrimeTag>
              }
            >
              <div className="space-y-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div style={{ color: "var(--prv-ink)" }} className="text-[13px] font-semibold">
                    {isZh ? "官方主题预设" : "Official Theme Preset"}
                  </div>
                  <PrimeTabs
                    ariaLabel={isZh ? "主题预设" : "Theme preset"}
                    value={basePreset}
                    onChange={setBasePreset}
                    options={[
                      { value: "Aura", label: "Aura" },
                      { value: "Lara", label: "Lara" },
                      { value: "Nora", label: "Nora" },
                    ]}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div style={{ color: "var(--prv-ink)" }} className="text-[13px] font-semibold">
                      {isZh ? "中性表面色阶" : "Neutral Surface Scale"}
                    </div>
                    <div style={{ color: "var(--prv-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "在 Slate 蓝灰与 Zinc 纯中性灰之间切换"
                        : "Switch between Slate and Zinc surface ladders"}
                    </div>
                  </div>
                  <PrimeTabs
                    ariaLabel={isZh ? "表面色阶" : "Surface scale"}
                    value={surfacePreset}
                    onChange={setSurfacePreset}
                    options={[
                      { value: "slate", label: "Slate" },
                      { value: "zinc", label: "Zinc" },
                    ]}
                  />
                </div>

                <div
                  style={{ borderColor: "var(--prv-border)" }}
                  className="space-y-3 border-t pt-4"
                >
                  <PrimeSwitch
                    checked={cssLayer}
                    onChange={setCssLayer}
                    label={
                      isZh
                        ? "启用 CSS Layer 样式隔离 (cssLayer)"
                        : "Enable CSS Layer Isolation (cssLayer)"
                    }
                    description={
                      isZh
                        ? "保证与 Tailwind CSS 工具类和平共存，避免权重冲突"
                        : "Ensures predictable specificity alongside Tailwind utilities"
                    }
                  />
                  <PrimeSwitch
                    checked={ripple}
                    onChange={setRipple}
                    label={
                      isZh ? "开启控件点击涟漪反馈 (ripple)" : "Enable Interactive Ripple Feedback"
                    }
                  />
                  <PrimeSwitch
                    checked={unstyledMode}
                    onChange={setUnstyledMode}
                    label={
                      isZh ? "纯 Unstyled + Pass-Through 模式" : "Unstyled + Pure Pass-Through Mode"
                    }
                  />
                </div>

                <div
                  style={{
                    backgroundColor: "var(--prv-bg-subtle)",
                    borderColor: "var(--prv-border)",
                    borderRadius: "var(--prv-radius-md)",
                  }}
                  className="overflow-x-auto border p-3"
                >
                  <pre
                    style={{
                      fontFamily: "var(--prv-font-mono)",
                      color: "var(--prv-ink-secondary)",
                    }}
                    className="text-[11.5px] leading-relaxed"
                  >
                    {presetCode}
                  </pre>
                </div>
              </div>
            </PrimeCard>
          </div>
        </div>
      </div>
    </div>
  );
}
