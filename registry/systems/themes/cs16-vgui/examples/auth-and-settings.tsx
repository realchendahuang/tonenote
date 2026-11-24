import { Check, Crosshair, Lock, Shield, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  VguiBadge,
  VguiButton,
  VguiCheckbox,
  VguiDialog,
  VguiIcon,
  VguiInput,
  VguiTabs,
  VguiWell,
  type VguiLocale,
} from "../primitives";

type OptionTab = "multiplayer" | "mouse" | "video";
type CrosshairSize = "small" | "medium" | "large";
type CrosshairColor = "green" | "gold" | "cyan";

interface AuthErrors {
  callsign?: string;
  squadTag?: string;
  rconPass?: string;
}

const SQUAD_RE = /^OPS-[A-Z0-9]{2,8}$/i;

export default function Cs16VguiAuthAndSettings({ locale = "zh" }: { locale?: VguiLocale }) {
  const isZh = locale === "zh";

  // Operator Auth & RCON Validation
  const [callsign, setCallsign] = React.useState("Kestrel_16");
  const [squadTag, setSquadTag] = React.useState("OPS-ALPHA");
  const [rconPass, setRconPass] = React.useState("");
  const [errors, setErrors] = React.useState<AuthErrors>({});
  const [verifying, setVerifying] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  // VGUI Options Panel
  const [optTab, setOptTab] = React.useState<OptionTab>("multiplayer");
  const [crosshairSize, setCrosshairSize] = React.useState<CrosshairSize>("medium");
  const [crosshairColor, setCrosshairColor] = React.useState<CrosshairColor>("green");
  const [sensitivity, setSensitivity] = React.useState("2.4");
  const [rawInput, setRawInput] = React.useState(true);
  const [showNetGraph, setShowNetGraph] = React.useState(true);
  const [autoSwitch, setAutoSwitch] = React.useState(false);
  const [centerId, setCenterId] = React.useState(true);

  const validate = (): AuthErrors => {
    const next: AuthErrors = {};
    if (callsign.trim().length < 3) {
      next.callsign = isZh
        ? "战员呼号至少需要 3 个字符（例如 Kestrel_16）。"
        : "Operator callsign must be at least 3 characters (e.g. Kestrel_16).";
    }
    if (!SQUAD_RE.test(squadTag.trim())) {
      next.squadTag = isZh
        ? "战队编号必须以 OPS- 开头并跟 2–8 位字母数字（如 OPS-ALPHA）。"
        : "Squad tag must match OPS-XXXX format (e.g. OPS-ALPHA).";
    }
    if (rconPass.trim().length < 6) {
      next.rconPass = isZh
        ? "RCON 控制台口令不得少于 6 位字符。"
        : "RCON password must be at least 6 characters long.";
    }
    return next;
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrs = validate();
    setErrors(nextErrs);
    if (Object.keys(nextErrs).length > 0) {
      setVerified(false);
      return;
    }
    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 650);
  };

  const reticleLen = crosshairSize === "small" ? 6 : crosshairSize === "large" ? 13 : 9;
  const reticleGap = crosshairSize === "small" ? 3 : crosshairSize === "large" ? 6 : 4;
  const reticleStroke =
    crosshairColor === "gold"
      ? "var(--vgu-gold)"
      : crosshairColor === "cyan"
        ? "var(--vgu-ink)"
        : "var(--vgu-green)";

  return (
    <div className="vgu-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Callsign & RCON Operator Authentication */}
        <div className="min-w-0 lg:col-span-5">
          <VguiDialog
            title={isZh ? "战员呼号与 RCON 鉴权" : "CALLSIGN & RCON AUTH"}
            statusRight={verified ? "AUTHORIZED" : "LOCKED"}
          >
            <form onSubmit={handleAuthSubmit} noValidate className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <VguiIcon icon={Lock} size="xs" className="text-[var(--vgu-gold-ink)]" />
                  <span>
                    {isZh ? "局域网裁判与管理员校验" : "LAN Server Operator Verification"}
                  </span>
                </div>
                <VguiBadge tone={verified ? "green" : "amber"}>
                  {verified ? (isZh ? "已鉴权" : "RCON OK") : isZh ? "待验证" : "GUEST"}
                </VguiBadge>
              </div>

              {verified ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--vgu-well)",
                    color: "var(--vgu-green)",
                  }}
                  className="vgu-bevel-sunken vgu-mono flex items-center gap-2 px-3 py-2 text-xs font-semibold"
                >
                  <VguiIcon icon={Check} size="xs" />
                  <span>
                    {isZh
                      ? `RCON 会话已建立：${callsign} [${squadTag.toUpperCase()}]`
                      : `RCON SESSION ACTIVE: ${callsign} [${squadTag.toUpperCase()}]`}
                  </span>
                </div>
              ) : null}

              <VguiInput
                label={isZh ? "玩家呼号 (Player Name)" : "PLAYER CALLSIGN"}
                value={callsign}
                onChange={(e) => {
                  setCallsign(e.target.value);
                  if (errors.callsign) setErrors((p) => ({ ...p, callsign: undefined }));
                }}
                error={errors.callsign}
                placeholder="Kestrel_16"
              />

              <VguiInput
                mono
                label={isZh ? "战队标签 (OPS-XXXX)" : "SQUAD TAG (OPS-XXXX)"}
                value={squadTag}
                onChange={(e) => {
                  setSquadTag(e.target.value);
                  if (errors.squadTag) setErrors((p) => ({ ...p, squadTag: undefined }));
                }}
                error={errors.squadTag}
                hint={
                  isZh
                    ? "可修改为错误前缀测试无障碍错误告警。"
                    : 'Edit to an invalid prefix to inspect accessible role="alert" output.'
                }
              />

              <VguiInput
                mono
                type="password"
                label={isZh ? "RCON 口令 (至少 6 位)" : "RCON PASSWORD (MIN 6 CHARS)"}
                value={rconPass}
                onChange={(e) => {
                  setRconPass(e.target.value);
                  if (errors.rconPass) setErrors((p) => ({ ...p, rconPass: undefined }));
                }}
                error={errors.rconPass}
                placeholder="••••••"
              />

              <div className="flex flex-wrap gap-2 pt-1">
                <VguiButton type="submit" variant="primary" loading={verifying}>
                  <VguiIcon icon={Shield} size="xs" />
                  <span>{isZh ? "登录并应用 RCON" : "Verify RCON"}</span>
                </VguiButton>
                <VguiButton
                  type="button"
                  variant="default"
                  onClick={() => {
                    setCallsign("Kestrel_16");
                    setSquadTag("OPS-ALPHA");
                    setRconPass("lan16ops");
                    setErrors({});
                  }}
                >
                  {isZh ? "填入演示凭据" : "Fill Demo"}
                </VguiButton>
              </div>
            </form>
          </VguiDialog>
        </div>

        {/* Right: Tabbed VGUI Options Dialog + Live Crosshair Preview */}
        <div className="min-w-0 lg:col-span-7">
          <VguiDialog
            title={isZh ? "系统选项 · OPTIONS" : "VGUI OPTIONS · CONFIG.CFG"}
            statusRight="100 HZ"
          >
            <div className="space-y-4">
              <VguiTabs
                activeId={optTab}
                onChange={(id) => setOptTab(id as OptionTab)}
                items={[
                  { id: "multiplayer", label: isZh ? "多人与准星 Multiplayer" : "Multiplayer" },
                  { id: "mouse", label: isZh ? "鼠标 Mouse" : "Mouse" },
                  { id: "video", label: isZh ? "显示 Video" : "Video" },
                ]}
              />

              <VguiWell className="space-y-4 p-4">
                {optTab === "multiplayer" ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="space-y-3 sm:col-span-7">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--vgu-gold-ink)]">
                        <VguiIcon icon={Crosshair} size="xs" />
                        <span>{isZh ? "战术准星外观 (Crosshair)" : "CROSSHAIR APPEARANCE"}</span>
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-[11px] text-[var(--vgu-ink-muted)]">
                          {isZh ? "准星尺寸" : "Reticle Size"}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {(["small", "medium", "large"] as const).map((sz) => (
                            <VguiButton
                              key={sz}
                              size="sm"
                              variant={crosshairSize === sz ? "primary" : "default"}
                              onClick={() => setCrosshairSize(sz)}
                            >
                              {sz.toUpperCase()}
                            </VguiButton>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-[11px] text-[var(--vgu-ink-muted)]">
                          {isZh ? "准星配色" : "Reticle Color"}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {(
                            [
                              { id: "green", label: isZh ? "战术绿" : "Green" },
                              { id: "gold", label: isZh ? "黄铜金" : "Brass" },
                              { id: "cyan", label: isZh ? "高对比白" : "Bone" },
                            ] as const
                          ).map((clr) => (
                            <VguiButton
                              key={clr.id}
                              size="sm"
                              variant={crosshairColor === clr.id ? "primary" : "default"}
                              onClick={() => setCrosshairColor(clr.id)}
                            >
                              {clr.label}
                            </VguiButton>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Live Crosshair Preview Well */}
                    <div className="sm:col-span-5">
                      <VguiWell deep className="flex flex-col items-center justify-center p-4">
                        <svg
                          viewBox="0 0 64 64"
                          className="h-24 w-24"
                          aria-label="Live Crosshair Preview"
                        >
                          <line
                            x1="32"
                            y1={32 - reticleGap - reticleLen}
                            x2="32"
                            y2={32 - reticleGap}
                            stroke={reticleStroke}
                            strokeWidth="2"
                          />
                          <line
                            x1="32"
                            y1={32 + reticleGap}
                            x2="32"
                            y2={32 + reticleGap + reticleLen}
                            stroke={reticleStroke}
                            strokeWidth="2"
                          />
                          <line
                            x1={32 - reticleGap - reticleLen}
                            y1="32"
                            x2={32 - reticleGap}
                            y2="32"
                            stroke={reticleStroke}
                            strokeWidth="2"
                          />
                          <line
                            x1={32 + reticleGap}
                            y1="32"
                            x2={32 + reticleGap + reticleLen}
                            y2="32"
                            stroke={reticleStroke}
                            strokeWidth="2"
                          />
                        </svg>
                        <span className="vgu-mono text-[10px] text-[var(--vgu-ink-muted)]">
                          cl_crosshair_size &quot;{crosshairSize}&quot;
                        </span>
                      </VguiWell>
                    </div>
                  </div>
                ) : optTab === "mouse" ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--vgu-gold-ink)]">
                      <VguiIcon icon={SlidersHorizontal} size="xs" />
                      <span>{isZh ? "鼠标灵敏度与原始输入" : "MOUSE SENSITIVITY & INPUT"}</span>
                    </div>
                    <VguiInput
                      mono
                      label={isZh ? "鼠标灵敏度 (sensitivity)" : "MOUSE SENSITIVITY"}
                      value={sensitivity}
                      onChange={(e) => setSensitivity(e.target.value)}
                    />
                    <VguiCheckbox
                      checked={rawInput}
                      onChange={setRawInput}
                      label={
                        isZh ? "启用原始鼠标输入 (m_rawinput 1)" : "Raw Mouse Input (m_rawinput 1)"
                      }
                      description={isZh ? "绕过系统加速曲线" : "Bypass OS pointer acceleration"}
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="vgu-mono text-xs text-[var(--vgu-gold-ink)]">
                      OPENGL · 1024×768 · 32-BIT · 100 HZ
                    </div>
                    <VguiCheckbox
                      checked={showNetGraph}
                      onChange={setShowNetGraph}
                      label={
                        isZh
                          ? "显示网络状态曲线 (net_graph 3)"
                          : "Show Net Graph Overlay (net_graph 3)"
                      }
                    />
                    <VguiCheckbox
                      checked={centerId}
                      onChange={setCenterId}
                      label={
                        isZh
                          ? "准星居中显示队友呼号 (hud_centerid 1)"
                          : "Center Player ID (hud_centerid 1)"
                      }
                    />
                  </div>
                )}

                <div
                  style={{ borderColor: "var(--vgu-rule)" }}
                  className="grid grid-cols-1 gap-2.5 border-t pt-3 sm:grid-cols-2"
                >
                  <VguiCheckbox
                    checked={autoSwitch}
                    onChange={setAutoSwitch}
                    label={
                      isZh ? "拾取武器自动切换 (_cl_autowepswitch)" : "Auto-Switch Picked Weapons"
                    }
                  />
                  <VguiCheckbox
                    checked={showNetGraph}
                    onChange={setShowNetGraph}
                    label={isZh ? "实时显示 FPS / 延迟计数" : "Live FPS & Ping Counter"}
                  />
                </div>
              </VguiWell>

              {/* Live CONFIG.CFG Preview */}
              <VguiWell
                deep
                className="vgu-mono space-y-1 p-3 text-[11px] text-[var(--vgu-ink-secondary)]"
              >
                <div className="text-[var(--vgu-gold-ink)]">
                  {"// userconfig.cfg — "}
                  {callsign || "PLAYER"}
                </div>
                <div>
                  name &quot;{callsign}&quot; · cl_crosshair_size &quot;{crosshairSize}&quot; ·
                  sensitivity &quot;{sensitivity}&quot;
                </div>
                <div>
                  m_rawinput &quot;{rawInput ? "1" : "0"}&quot; · net_graph &quot;
                  {showNetGraph ? "3" : "0"}&quot; · _cl_autowepswitch &quot;
                  {autoSwitch ? "1" : "0"}&quot;
                </div>
              </VguiWell>
            </div>
          </VguiDialog>
        </div>
      </div>
    </div>
  );
}
