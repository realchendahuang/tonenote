import { Check, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  NxtBadge,
  NxtButton,
  NxtCubeMark,
  NxtIcon,
  NxtInput,
  NxtModePicker,
  NxtToggle,
  NxtWindow,
  nxtModeClass,
  type NxtLocale,
  type NxtModeId,
} from "../primitives";

export default function NextStepNetInfoAuthSettings({ locale = "zh" }: { locale?: NxtLocale }) {
  const isZh = locale === "zh";
  const [mode, setMode] = React.useState<NxtModeId>("mono");
  const [username, setUsername] = React.useState("");
  const [netInfoKey, setNetInfoKey] = React.useState("");
  const [userErr, setUserErr] = React.useState("");
  const [keyErr, setKeyErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  const [leftScrollbars, setLeftScrollbars] = React.useState(true);
  const [dpsAntialias, setDpsAntialias] = React.useState(true);
  const [autoDock, setAutoDock] = React.useState(false);
  const [largeIcons, setLargeIcons] = React.useState(true);

  const fillDemo = () => {
    setUsername("cube.architect");
    setNetInfoKey("NXT-89-MEGAPXL-33");
    setUserErr("");
    setKeyErr("");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    let ok = true;
    if (!username.trim() || username.trim().length < 3) {
      setUserErr(
        isZh ? "请输入至少 3 位的 NetInfo 用户名。" : "Enter a valid NetInfo username (3+ chars)."
      );
      ok = false;
    } else {
      setUserErr("");
    }
    if (!netInfoKey.trim().startsWith("NXT-") || netInfoKey.trim().length < 12) {
      setKeyErr(
        isZh
          ? "NetInfo 密钥必须以 NXT- 开头且不少于 12 位。"
          : "NetInfo workstation key must start with NXT- (12+ chars)."
      );
      ok = false;
    } else {
      setKeyErr("");
    }
    if (!ok) {
      setSignedIn(false);
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSignedIn(true);
    }, 420);
  };

  const defaultsOutput = [
    "# MonolithStep 3.3 User Defaults (~/.NeXT/.NeXTdefaults)",
    `defaults write Workspace LeftHandScrollbars ${leftScrollbars ? "YES" : "NO"}`,
    `defaults write DPS FontAntialiasing ${dpsAntialias ? "YES" : "NO"}`,
    `defaults write Dock AutoHideRightRail ${autoDock ? "YES" : "NO"}`,
    `defaults write Dock TileSizePixels ${largeIcons ? "64" : "48"}`,
    `defaults write MonolithStep DisplayMode "${mode}"`,
    `# NetInfo Auth: ${signedIn ? `AUTHENTICATED (${username})` : "LOCKED"}`,
  ].join("\n");

  return (
    <div className={`nxt-root ${nxtModeClass(mode)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--nxt-border-strong)] pb-4">
          <div className="min-w-0 space-y-1.5">
            <NxtBadge tone="mono">NETINFO · PREFERENCES.APP</NxtBadge>
            <h1 className="text-2xl font-bold tracking-[-0.02em] text-[var(--nxt-ink)]">
              {isZh ? "NetInfo 登录面板与工作站偏好" : "NetInfo Login & Workstation Preferences"}
            </h1>
          </div>
          <NxtModePicker value={mode} onChange={setMode} locale={locale} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 6 Columns: Classic Centered NeXTSTEP Login Panel */}
          <div className="min-w-0 lg:col-span-6">
            <NxtWindow
              title="MonolithStep 3.3 — cube-04.monolith.local"
              statusText={
                signedIn
                  ? isZh
                    ? "NetInfo 域已验证 · Workspace 准备就绪"
                    : "NetInfo Domain Verified · Workspace Ready"
                  : isZh
                    ? "输入凭据并按回车 ↵ 登录"
                    : "Enter credentials and press Return ↵"
              }
            >
              <form onSubmit={handleLogin} className="space-y-4" noValidate>
                <div className="nxt-bevel-sunken flex flex-wrap items-center justify-between gap-3 p-3.5">
                  <div className="flex items-center gap-3">
                    <NxtCubeMark className="h-10 w-10 shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-[var(--nxt-ink)]">
                        MonolithStep™ Release 3.3
                      </div>
                      <div className="nxt-mono text-[11px] text-[var(--nxt-ink-muted)]">
                        Host: cube-04.monolith.local
                      </div>
                    </div>
                  </div>
                  <NxtButton size="sm" variant="bevel" onClick={fillDemo}>
                    <NxtIcon icon={Sparkles} size="xs" />
                    {isZh ? "填入演示凭据" : "Fill Demo"}
                  </NxtButton>
                </div>

                <NxtInput
                  label={isZh ? "NetInfo 用户名 (Name)" : "NetInfo Name"}
                  placeholder="cube.architect"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  error={userErr}
                />

                <NxtInput
                  label={isZh ? "工作站密钥 (NXT-*)" : "Workstation Key (NXT-*)"}
                  placeholder="NXT-89-MEGAPXL-33"
                  value={netInfoKey}
                  onChange={(e) => setNetInfoKey(e.target.value)}
                  error={keyErr}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    {signedIn ? (
                      <NxtBadge tone="emerald">
                        <NxtIcon icon={Check} size="xs" />
                        {isZh ? "NetInfo 已登录" : "Session Active"}
                      </NxtBadge>
                    ) : (
                      <span className="nxt-mono flex items-center gap-1 text-xs text-[var(--nxt-ink-muted)]">
                        <NxtIcon icon={KeyRound} size="xs" />
                        /netinfo/local
                      </span>
                    )}
                  </div>
                  <NxtButton type="submit" variant="primary" showReturn loading={loading}>
                    <NxtIcon icon={ShieldCheck} size="xs" />
                    {loading
                      ? isZh
                        ? "验证 NetInfo..."
                        : "Authenticating..."
                      : isZh
                        ? "登录工作站"
                        : "Log In"}
                  </NxtButton>
                </div>
              </form>
            </NxtWindow>
          </div>

          {/* Right 6 Columns: NeXTSTEP Preferences & Live defaults write Export */}
          <div className="min-w-0 lg:col-span-6">
            <NxtWindow
              title={isZh ? "Preferences.app · 工作站偏好" : "Preferences.app · System Defaults"}
              statusText="~/.NeXT/.NeXTdefaults"
            >
              <div className="space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--nxt-ink)]">
                  <NxtIcon icon={Sliders} size="sm" />
                  <span>
                    {isZh ? "桌面与 Display PostScript 设置" : "Desktop & Display PostScript"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <NxtToggle
                    checked={leftScrollbars}
                    onChange={setLeftScrollbars}
                    label={isZh ? "左侧滚动条" : "Left Scrollbars"}
                    hint={isZh ? "1989 原版滚动轨道位置" : "Canonical 1989 placement"}
                  />
                  <NxtToggle
                    checked={dpsAntialias}
                    onChange={setDpsAntialias}
                    label={isZh ? "PostScript 灰阶抗锯齿" : "DPS Grayscale AA"}
                    hint={isZh ? "四阶字体亚像素平滑" : "4-shade outline smoothing"}
                  />
                  <NxtToggle
                    checked={autoDock}
                    onChange={setAutoDock}
                    label={isZh ? "自动隐藏右侧停靠栏" : "Auto-Hide Dock Rail"}
                    hint={isZh ? "释放 64px 水平宽度" : "Reclaim 64px horizontal width"}
                  />
                  <NxtToggle
                    checked={largeIcons}
                    onChange={setLargeIcons}
                    label={isZh ? "64×64 标准应用瓷砖" : "64×64 Standard Tiles"}
                    hint={isZh ? "关闭时切换为 48×48" : "48×48 compact when off"}
                  />
                </div>

                <div className="nxt-bevel-sunken overflow-x-auto bg-[var(--nxt-bg-card)] p-3.5">
                  <pre className="nxt-mono min-w-[300px] text-xs leading-relaxed text-[var(--nxt-ink-sub)]">
                    {defaultsOutput}
                  </pre>
                </div>
              </div>
            </NxtWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
