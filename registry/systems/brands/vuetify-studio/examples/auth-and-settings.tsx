import { CheckCircle2, KeyRound, Sliders } from "lucide-react";
import * as React from "react";
import {
  VeloDeckMark,
  VuetifyAlert,
  VuetifyButton,
  VuetifyCard,
  VuetifyChip,
  VuetifyInput,
  VuetifySwitch,
  VuetifyTabs,
} from "../primitives";

export default function VuetifyAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("lead@velodeck.example");
  const [key, setKey] = React.useState("vtf_bp_8821");
  const [authed, setAuthed] = React.useState(false);

  const [density, setDensity] = React.useState<"default" | "comfortable" | "compact">("default");
  const [mdBlueprint, setMdBlueprint] = React.useState<"md1" | "md2" | "md3">("md3");
  const [ripple, setRipple] = React.useState(true);
  const [railDefault, setRailDefault] = React.useState(false);

  const emailError =
    !email.includes("@") || !email.includes(".")
      ? isZh
        ? "请输入有效的蓝图工坊邮箱。"
        : "Enter a valid studio email address."
      : undefined;

  const keyError =
    key.trim().length < 6
      ? isZh
        ? "访问令牌长度至少需要 6 位。"
        : "Access key must be at least 6 characters."
      : undefined;

  const configSnippet = `import { ${mdBlueprint} } from "vuetify/blueprints";

export default createVuetify({
  blueprint: ${mdBlueprint},
  defaults: {
    global: { density: "${density}", ripple: ${ripple} },
    VNavigationDrawer: { rail: ${railDefault} },
    VCard: { elevation: 2 }
  },
  theme: {
    themes: {
      light: { colors: { primary: "#1867C0", secondary: "#00796B" } },
      dark: { colors: { primary: "#6EC1FF", secondary: "#4DB6AC" } }
    }
  }
});`;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailError && !keyError) setAuthed(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--vtf-bg)",
        color: "var(--vtf-ink)",
        fontFamily: "var(--vtf-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Blueprint Studio Auth */}
          <div className="min-w-0 lg:col-span-5">
            <VuetifyCard
              elevation={4}
              title={isZh ? "VeloDeck 蓝图工作台登录" : "VeloDeck Blueprint Sign-In"}
              subtitle={
                isZh
                  ? "同步企业级 createVuetify 蓝图配置"
                  : "Sync enterprise createVuetify Blueprint defaults"
              }
            >
              <form onSubmit={handleLogin} className="space-y-4 p-5">
                <div className="flex items-center gap-3">
                  <VeloDeckMark className="h-9 w-9" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold">VeloDeck Studio</div>
                    <div style={{ color: "var(--vtf-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "蓝图钴蓝 · 结构化海拔体系"
                        : "Blueprint Cobalt · Structured Elevation"}
                    </div>
                  </div>
                </div>

                <VuetifyInput
                  type="email"
                  label={isZh ? "架构师邮箱" : "Architect Email"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setAuthed(false);
                  }}
                  error={emailError}
                />

                <VuetifyInput
                  label={isZh ? "蓝图工坊密钥" : "Studio Access Key"}
                  value={key}
                  onChange={(e) => {
                    setKey(e.target.value);
                    setAuthed(false);
                  }}
                  error={keyError}
                />

                {authed && !emailError && !keyError && (
                  <VuetifyAlert
                    tone="success"
                    title={isZh ? "工作台鉴权通过" : "Studio Session Active"}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="shrink-0" />
                      {isZh
                        ? `已认证 ${email}，当前应用密度为 ${density}。`
                        : `Authenticated ${email} with ${density} Blueprint density.`}
                    </span>
                  </VuetifyAlert>
                )}

                <VuetifyButton
                  type="submit"
                  variant="elevated"
                  size="md"
                  className="w-full"
                  disabled={Boolean(emailError || keyError)}
                >
                  <KeyRound size={14} />
                  <span>{isZh ? "登录蓝图工坊" : "Sign In to Studio"}</span>
                </VuetifyButton>
              </form>
            </VuetifyCard>
          </div>

          {/* Right: createVuetify Blueprint Studio */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <VuetifyCard
              elevation={2}
              title={isZh ? "createVuetify() 蓝图配置器" : "createVuetify() Blueprint Configurator"}
              action={
                <VuetifyChip tone="secondary">
                  <Sliders size={11} />
                  <span>v3.7 MIT</span>
                </VuetifyChip>
              }
            >
              <div className="space-y-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div style={{ color: "var(--vtf-ink)" }} className="text-[13px] font-semibold">
                      {isZh ? "全局组件密度 (defaults.global.density)" : "Global Component Density"}
                    </div>
                    <div style={{ color: "var(--vtf-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "统一控制输入框、抽屉行与表格行高"
                        : "Controls input, drawer item, and table heights globally"}
                    </div>
                  </div>
                  <VuetifyTabs
                    ariaLabel={isZh ? "全局密度" : "Global density"}
                    value={density}
                    onChange={setDensity}
                    options={[
                      { value: "default", label: "Default" },
                      { value: "comfortable", label: "Comfort" },
                      { value: "compact", label: "Compact" },
                    ]}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div style={{ color: "var(--vtf-ink)" }} className="text-[13px] font-semibold">
                    {isZh ? "基础蓝图基底" : "Base Blueprint Preset"}
                  </div>
                  <VuetifyTabs
                    ariaLabel={isZh ? "蓝图基底" : "Blueprint base"}
                    value={mdBlueprint}
                    onChange={setMdBlueprint}
                    options={[
                      { value: "md1", label: "MD1" },
                      { value: "md2", label: "MD2" },
                      { value: "md3", label: "MD3" },
                    ]}
                  />
                </div>

                <div
                  style={{ borderColor: "var(--vtf-border)" }}
                  className="space-y-3 border-t pt-4"
                >
                  <VuetifySwitch
                    checked={ripple}
                    onChange={setRipple}
                    label={isZh ? "启用交互点击波纹 (ripple)" : "Enable Interactive Ripple"}
                  />
                  <VuetifySwitch
                    checked={railDefault}
                    onChange={setRailDefault}
                    label={
                      isZh
                        ? "默认收拢 NavigationDrawer 窄轨"
                        : "Start NavigationDrawer in Rail Mode"
                    }
                  />
                </div>

                <div
                  style={{
                    backgroundColor: "var(--vtf-bg-subtle)",
                    borderColor: "var(--vtf-border)",
                    borderRadius: "var(--vtf-radius-md)",
                  }}
                  className="overflow-x-auto border p-3"
                >
                  <pre
                    style={{
                      fontFamily: "var(--vtf-font-mono)",
                      color: "var(--vtf-ink-secondary)",
                    }}
                    className="text-[11.5px] leading-relaxed"
                  >
                    {configSnippet}
                  </pre>
                </div>
              </div>
            </VuetifyCard>
          </div>
        </div>
      </div>
    </div>
  );
}
