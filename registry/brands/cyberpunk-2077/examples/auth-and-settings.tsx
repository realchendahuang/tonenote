import { CheckCircle2, Cpu, KeyRound, ShieldAlert, ShieldCheck, Sliders, Zap } from "lucide-react";
import * as React from "react";
import {
  CyberBadge,
  CyberBarcodeTag,
  CyberButton,
  CyberChamferCard,
  CyberIcon,
  CyberInput,
  CyberMark,
  CyberTabs,
  CyberToggle,
  type CyberLocale,
} from "../primitives";

type HudProfile = "acid-yellow" | "ice-crimson" | "net-cyan";

interface JackInErrors {
  handle?: string;
  shardId?: string;
  passkey?: string;
}

const SHARD_RE = /^KIRA-[0-9A-F]{4}$/i;

export default function CyberpunkAuthAndSettings({ locale = "zh" }: { locale?: CyberLocale }) {
  const isZh = locale === "zh";

  // Neural Jack-In Form State
  const [handle, setHandle] = React.useState("KIRA_V2077");
  const [shardId, setShardId] = React.useState("KIRA-BD55");
  const [passkey, setPasskey] = React.useState("");
  const [errors, setErrors] = React.useState<JackInErrors>({});
  const [connecting, setConnecting] = React.useState(false);
  const [jackedIn, setJackedIn] = React.useState(false);

  // Cyberdeck HUD Settings State
  const [hudProfile, setHudProfile] = React.useState<HudProfile>("acid-yellow");
  const [scanlines, setScanlines] = React.useState(true);
  const [glitchFx, setGlitchFx] = React.useState(true);
  const [ramBoost, setRamBoost] = React.useState(false);

  const validate = (): JackInErrors => {
    const next: JackInErrors = {};
    if (handle.trim().length < 3) {
      next.handle = isZh
        ? "黑客代号至少需包含 3 个字符。"
        : "Netrunner handle must be at least 3 characters.";
    }
    if (!SHARD_RE.test(shardId.trim())) {
      next.shardId = isZh
        ? "神经芯片编号须匹配 KIRA-XXXX 十六进制格式（例如 KIRA-BD55）。"
        : "Neural shard ID must match KIRA-XXXX hex format (e.g. KIRA-BD55).";
    }
    if (passkey.trim().length < 8) {
      next.passkey = isZh
        ? "接入密匙至少需 8 位字符以通过黑墙握手。"
        : "Passkey requires at least 8 characters to clear Blackwall handshake.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setJackedIn(false);
      return;
    }
    setErrors({});
    setConnecting(true);
    window.setTimeout(() => {
      setConnecting(false);
      setJackedIn(true);
    }, 320);
  };

  const fillDemoShard = () => {
    setHandle("KIRA_V2077");
    setShardId("KIRA-BD55");
    setPasskey("nightnet-2077-ice");
    setErrors({});
  };

  const cardTone =
    hudProfile === "ice-crimson" ? "crimson" : hudProfile === "net-cyan" ? "cyan" : "yellow";

  return (
    <div
      className={`cpk-root min-h-full w-full overflow-x-hidden ${scanlines ? "cpk-scanlines" : ""}`}
    >
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <CyberBadge tone="yellow">
              <CyberMark className="h-3.5 w-3.5" />
              <span>{isZh ? "神经接入与接入仓配置" : "NEURAL JACK-IN & DECK CONFIG"}</span>
            </CyberBadge>
            <CyberBadge tone={jackedIn ? "cyan" : "crimson"}>
              <CyberIcon icon={jackedIn ? ShieldCheck : ShieldAlert} size="xs" />
              <span>
                {jackedIn
                  ? isZh
                    ? `链路已连接 · ${shardId.toUpperCase()}`
                    : `JACKED IN · ${shardId.toUpperCase()}`
                  : isZh
                    ? "尚未完成芯片握手"
                    : "HANDSHAKE REQUIRED"}
              </span>
            </CyberBadge>
          </div>
          <CyberBarcodeTag code="V-2077 // AUTH" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Neural Link Authentication Form */}
          <CyberChamferCard
            title={isZh ? "神经插槽身份握手" : "NEURAL PORT HANDSHAKE"}
            serial="PORT: 0x01"
            tone="yellow"
            hazard
            glitchOffset
            className="lg:col-span-6"
          >
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <CyberInput
                label={isZh ? "黑客呼号 (NETRUNNER HANDLE)" : "NETRUNNER HANDLE"}
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                error={errors.handle}
                mono
                placeholder="KIRA_V2077"
              />

              <CyberInput
                label={isZh ? "神经芯片编号 (SHARD ID)" : "NEURAL SHARD ID"}
                value={shardId}
                onChange={(e) => setShardId(e.target.value)}
                error={errors.shardId}
                mono
                placeholder="KIRA-BD55"
                hint={isZh ? "十六进制校验格式：KIRA-XXXX" : "Hex signature format: KIRA-XXXX"}
              />

              <CyberInput
                label={isZh ? "黑墙接入密匙 (PASSKEY)" : "BLACKWALL PASSKEY"}
                type="password"
                value={passkey}
                onChange={(e) => setPasskey(e.target.value)}
                error={errors.passkey}
                mono
                placeholder={isZh ? "输入至少 8 位密匙" : "Minimum 8 characters"}
              />

              {jackedIn ? (
                <div
                  style={{
                    borderColor: "var(--cpk-cyan)",
                    backgroundColor: "var(--cpk-cyan-soft)",
                    color: "var(--cpk-cyan-text)",
                  }}
                  className="cpk-mono flex items-center gap-2 border px-3 py-2 text-xs font-bold"
                >
                  <CyberIcon icon={CheckCircle2} size="sm" />
                  <span>
                    {isZh
                      ? `神经同步成功：${handle} 已挂载 ${ramBoost ? "32" : "24"} RAM 通道。`
                      : `NEURAL SYNC OK: ${handle} linked with ${ramBoost ? "32" : "24"} RAM deck.`}
                  </span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <CyberButton size="sm" variant="ghost" onClick={fillDemoShard}>
                  <CyberIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "载入示例芯片" : "LOAD DEMO SHARD"}</span>
                </CyberButton>
                <div className="flex items-center gap-2">
                  <CyberButton
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setPasskey("");
                      setErrors({});
                      setJackedIn(false);
                    }}
                  >
                    <span>{isZh ? "断开" : "EJECT"}</span>
                  </CyberButton>
                  <CyberButton
                    type="submit"
                    size="sm"
                    variant="yellow"
                    tag="_IN"
                    loading={connecting}
                  >
                    <CyberIcon icon={Zap} size="xs" />
                    <span>{isZh ? "执行接入" : "JACK IN"}</span>
                  </CyberButton>
                </div>
              </div>
            </form>
          </CyberChamferCard>

          {/* Right: Cyberdeck HUD Config + Live Chamfered Operator Badge */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <CyberChamferCard
              title={isZh ? "接入仓光学 HUD 设定" : "CYBERDECK OPTICS CONFIG"}
              serial="OS v4.2"
              tone="cyan"
            >
              <div className="space-y-4">
                <div>
                  <div className="cpk-mono mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase text-[var(--cpk-ink-muted)]">
                    <CyberIcon icon={Sliders} size="xs" />
                    <span>{isZh ? "光学边框主色配置" : "OPTICS BORDER PROFILE"}</span>
                  </div>
                  <CyberTabs
                    value={hudProfile}
                    onChange={setHudProfile}
                    options={[
                      { value: "acid-yellow", code: "Y", label: isZh ? "赛博黄" : "ACID" },
                      { value: "ice-crimson", code: "R", label: isZh ? "绯红警报" : "CRIMSON" },
                      { value: "net-cyan", code: "C", label: isZh ? "电光青" : "CYAN" },
                    ]}
                  />
                </div>

                <div style={{ borderColor: "var(--cpk-rule)" }} className="space-y-3 border-t pt-4">
                  {[
                    {
                      label: isZh ? "CRT 光学扫描线纹理" : "CRT Optics Scanline Overlay",
                      desc: isZh
                        ? "模拟义眼视网膜微扫描线"
                        : "Subtle horizontal netrunner optics lines",
                      checked: scanlines,
                      onChange: setScanlines,
                    },
                    {
                      label: isZh ? "机械故障错位阴影" : "Glitch-Offset Frame Shadow",
                      desc: isZh
                        ? "在切角主卡片后叠加霓虹绯红错位层"
                        : "Renders crimson offset beneath chamfer cards",
                      checked: glitchFx,
                      onChange: setGlitchFx,
                    },
                    {
                      label: isZh
                        ? "接入仓 RAM 超频 (+8 UNITS)"
                        : "Cyberdeck RAM Overclock (+8 UNITS)",
                      desc: isZh
                        ? "解锁高危黑墙并发守护进程"
                        : "Unlocks simultaneous Blackwall daemons",
                      checked: ramBoost,
                      onChange: setRamBoost,
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--cpk-ink)]">{item.label}</div>
                        <div className="text-[11px] text-[var(--cpk-ink-muted)]">{item.desc}</div>
                      </div>
                      <CyberToggle
                        checked={item.checked}
                        onChange={item.onChange}
                        ariaLabel={item.label}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </CyberChamferCard>

            {/* Live Chamfered Operator Card Preview */}
            <CyberChamferCard
              title={isZh ? "实时夜网操作员身份牌" : "LIVE OPERATOR ID PLATE"}
              serial={shardId.toUpperCase() || "KIRA-0000"}
              tone={cardTone}
              glitchOffset={glitchFx}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0 space-y-1">
                  <div className="cpk-display text-xl font-bold uppercase text-[var(--cpk-ink)]">
                    {handle || "UNKNOWN_RUNNER"}
                  </div>
                  <div className="cpk-mono flex flex-wrap items-center gap-2 text-xs text-[var(--cpk-cyan-text)]">
                    <CyberIcon icon={Cpu} size="xs" />
                    <span>{ramBoost ? "32 RAM OVERCLOCK" : "24 RAM STANDARD"}</span>
                  </div>
                </div>
                <CyberBarcodeTag code={`V-2077 // ${shardId.toUpperCase() || "NULL"}`} compact />
              </div>
            </CyberChamferCard>
          </div>
        </div>
      </div>
    </div>
  );
}
