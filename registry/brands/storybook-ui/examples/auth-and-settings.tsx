import { Check, KeyRound, Mail, Settings2, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  StoryAlert,
  StoryBadge,
  StoryBenchMark,
  StoryButton,
  StoryInput,
  StoryPane,
  StorySegmented,
  StorySwitch,
} from "../primitives";

export default function StorybookAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [authTab, setAuthTab] = React.useState<"token" | "email">("token");
  const [projectToken, setProjectToken] = React.useState("sb_proj_coral_9042");
  const [email, setEmail] = React.useState("qa@storybench.demo");
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [connected, setConnected] = React.useState(false);

  const [panelPos, setPanelPos] = React.useState<"bottom" | "right">("bottom");
  const [showRoots, setShowRoots] = React.useState(true);
  const [defaultGrid, setDefaultGrid] = React.useState(true);
  const [a11yAddon, setA11yAddon] = React.useState(true);
  const [saved, setSaved] = React.useState(false);

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === "token" && !projectToken.startsWith("sb_")) {
      setErrorMsg(
        isZh
          ? "工坊项目令牌须以 sb_ 开头（例如 sb_proj_coral_9042）。"
          : "Project tokens must start with sb_ (e.g. sb_proj_coral_9042)."
      );
      setConnected(false);
      return;
    }
    if (authTab === "email" && !email.includes("@")) {
      setErrorMsg(
        isZh ? "请输入有效的研发或设计评审邮箱。" : "Enter a valid engineering or QA email."
      );
      setConnected(false);
      return;
    }
    setErrorMsg(null);
    setConnected(true);
  };

  const handleSave = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1400);
  };

  const managerTs = `// .storybench/manager.ts\naddons.setConfig({\n  panelPosition: "${panelPos}",\n  sidebar: { showRoots: ${showRoots} },\n  canvas: { defaultGrid: ${defaultGrid} },\n  a11y: { liveAudit: ${a11yAddon} },\n});`;

  return (
    <div
      style={{
        backgroundColor: "var(--sbk-bg)",
        color: "var(--sbk-ink)",
        fontFamily: "var(--sbk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{ backgroundColor: "var(--sbk-bg-toolbar)", borderColor: "var(--sbk-border)" }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <StoryBenchMark className="h-6 w-6" />
            <span className="text-sm font-extrabold">
              {isZh ? "快照同步鉴权与 Manager 配置" : "Snapshot Sync Auth & Manager Config"}
            </span>
          </div>
          <StoryBadge tone="cyan">.storybench/manager.ts</StoryBadge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Workshop Snapshot Auth */}
          <StoryPane className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="inline-flex items-center gap-1.5 text-base font-extrabold">
                <ShieldCheck size={16} style={{ color: "var(--sbk-primary-ink)" }} />
                <span>{isZh ? "连接视觉回归云端" : "Connect Visual Review"}</span>
              </h1>
              <StorySegmented
                ariaLabel="Auth mode"
                value={authTab}
                onChange={(next) => {
                  setAuthTab(next);
                  setErrorMsg(null);
                  setConnected(false);
                }}
                options={[
                  { value: "token", label: isZh ? "项目令牌" : "Token" },
                  { value: "email", label: isZh ? "团队邮箱" : "Email" },
                ]}
              />
            </div>

            <form onSubmit={handleConnect} className="space-y-4">
              {authTab === "token" ? (
                <StoryInput
                  label={isZh ? "StoryBench 项目令牌" : "StoryBench Project Token"}
                  value={projectToken}
                  onChange={(e) => setProjectToken(e.target.value)}
                  error={errorMsg}
                  helperText={
                    isZh
                      ? "用于上传 CI 视觉基线与 A11y 报告（sb_ 开头）。"
                      : "Uploads CI visual baselines and A11y reports (starts with sb_)."
                  }
                />
              ) : (
                <StoryInput
                  label={isZh ? "团队评审邮箱" : "Team Review Email"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errorMsg}
                  helperText={
                    isZh
                      ? "接收组件视觉 Diff 通知与 PR 审批链接。"
                      : "Receives component diff notices and PR approval links."
                  }
                />
              )}

              <StoryButton type="submit" variant="primary" size="md" className="w-full">
                {authTab === "token" ? <KeyRound size={14} /> : <Mail size={14} />}
                <span>{isZh ? "验证并连接工坊" : "Verify & Connect"}</span>
              </StoryButton>
            </form>

            {connected && (
              <StoryAlert tone="success" title={isZh ? "工坊云端连接成功" : "Workshop Connected"}>
                {isZh
                  ? `已绑定凭证 ${authTab === "token" ? projectToken : email}，准备同步组件故事快照。`
                  : `Authenticated with ${authTab === "token" ? projectToken : email}; ready to sync snapshots.`}
              </StoryAlert>
            )}
          </StoryPane>

          {/* Right: Manager Layout & Addon Settings */}
          <StoryPane className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-base font-extrabold">
                <Settings2 size={16} style={{ color: "var(--sbk-cyan-ink)" }} />
                <span>{isZh ? "Manager 界面布局" : "Manager UI Layout"}</span>
              </h2>
              <StoryButton variant="soft-cyan" size="xs" onClick={handleSave}>
                {saved ? <Check size={12} /> : null}
                <span>
                  {saved ? (isZh ? "已保存" : "Saved") : isZh ? "写入配置" : "Save Config"}
                </span>
              </StoryButton>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold">
                {isZh ? "Addon 检查器停靠位置" : "Addon Panel Position"}
              </span>
              <StorySegmented
                ariaLabel="Panel position"
                value={panelPos}
                onChange={setPanelPos}
                options={[
                  { value: "bottom", label: isZh ? "底部 Bottom" : "Bottom" },
                  { value: "right", label: isZh ? "右侧 Right" : "Right" },
                ]}
              />
            </div>

            <StorySwitch
              checked={showRoots}
              onChange={setShowRoots}
              label={isZh ? "显示侧栏顶层分组（showRoots）" : "Show Sidebar Root Groups"}
              description={
                isZh
                  ? "在 Component Explorer 中保留大写顶层类目标题。"
                  : "Displays uppercase root headers inside the Component Explorer."
              }
            />

            <StorySwitch
              checked={defaultGrid}
              onChange={setDefaultGrid}
              label={isZh ? "默认开启 16px 画布点阵" : "Enable 16px Canvas Grid by Default"}
            />

            <StorySwitch
              checked={a11yAddon}
              onChange={setA11yAddon}
              label={isZh ? "自动运行 A11y WCAG 审计" : "Auto-Run A11y WCAG Audit"}
            />

            <pre
              style={{
                backgroundColor: "var(--sbk-bg-subtle)",
                borderColor: "var(--sbk-border)",
                borderRadius: "var(--sbk-radius-md)",
                fontFamily: "var(--sbk-font-mono)",
              }}
              className="overflow-x-auto border p-3 text-[11.5px] leading-relaxed"
            >
              <code>{managerTs}</code>
            </pre>
          </StoryPane>
        </div>
      </main>
    </div>
  );
}
