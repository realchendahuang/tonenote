import {
  CheckCircle2,
  KeyRound,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Tv,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  VaporBadge,
  VaporButton,
  VaporChromeCard,
  VaporIcon,
  VaporInput,
  VaporMark,
  VaporSegmented,
  VaporSwitch,
  VaporVhsOsd,
} from "../primitives";

type AuthLocale = "zh" | "en";
type MemberTier = "vip" | "producer" | "driver";
type ScanlineDensity = "off" | "subtle" | "retro";

const HANDLE_RE = /^[A-Za-z0-9_-]{3,24}$/;

export default function VaporwaveClubPassExample({ locale = "zh" }: { locale?: AuthLocale }) {
  const isZh = locale === "zh";

  // Neon Club Pass Auth State
  const [handle, setHandle] = React.useState("MIAMI_SYNTH_87");
  const [passkey, setPasskey] = React.useState("OUTRUN-1987");
  const [handleError, setHandleError] = React.useState<string | null>(null);
  const [passkeyError, setPasskeyError] = React.useState<string | null>(null);
  const [tier, setTier] = React.useState<MemberTier>("vip");
  const [authStatus, setAuthStatus] = React.useState<"idle" | "loading" | "verified" | "error">(
    "verified"
  );

  // VHS / CRT Console Settings State
  const [scanDensity, setScanDensity] = React.useState<ScanlineDensity>("subtle");
  const [gridSpeed, setGridSpeed] = React.useState<"cruise" | "turbo" | "paused">("cruise");
  const [trackingOffset, setTrackingOffset] = React.useState(0);
  const [dolbyStereo, setDolbyStereo] = React.useState(true);
  const [autoRewind, setAutoRewind] = React.useState(true);
  const [osdStampOn, setOsdStampOn] = React.useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authStatus === "loading") return;

    const cleanHandle = handle.trim();
    const cleanPass = passkey.trim();
    let hasErr = false;

    if (!HANDLE_RE.test(cleanHandle)) {
      setHandleError(
        isZh
          ? "代号需为 3-24 位字母、数字、下划线或连字符（如 MIAMI_SYNTH_87）。"
          : "Handle must be 3-24 letters, digits, underscores, or hyphens."
      );
      hasErr = true;
    } else {
      setHandleError(null);
    }

    if (cleanPass.length < 6) {
      setPasskeyError(
        isZh
          ? "通行密钥至少需要 6 位字符（如 OUTRUN-1987）。"
          : "Club passkey must be at least 6 characters long."
      );
      hasErr = true;
    } else {
      setPasskeyError(null);
    }

    if (hasErr) {
      setAuthStatus("error");
      return;
    }

    setAuthStatus("loading");
    window.setTimeout(() => {
      setAuthStatus("verified");
    }, 380);
  };

  const TIER_META: Record<
    MemberTier,
    { code: string; tone: "magenta" | "cyan" | "gold"; zh: string; en: string }
  > = {
    vip: { code: "TIER-01", tone: "gold", zh: "霓虹贵宾", en: "ARCADE VIP" },
    producer: { code: "TIER-02", tone: "cyan", zh: "合成器制作人", en: "SYNTH PRODUCER" },
    driver: { code: "TIER-03", tone: "magenta", zh: "午夜车手", en: "NIGHT DRIVER" },
  };

  const activeTier = TIER_META[tier];

  return (
    <div className="vap-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 sm:py-8">
        {/* Masthead */}
        <header
          style={{ borderColor: "var(--vap-border-strong)" }}
          className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <VaporMark className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <h1 className="vap-display text-lg font-extrabold text-[var(--vap-ink)] sm:text-2xl">
                {isZh ? "霓虹俱乐部通行证与 VHS 视觉控制台" : "NEON CLUB PASS & VHS VISUAL CONSOLE"}
              </h1>
              <div className="vap-mono text-[11px] text-[var(--vap-ink-muted)]">
                CHROME ACCESS TERMINAL · FM 88.4 MEMBER PORTAL
              </div>
            </div>
          </div>

          {osdStampOn ? (
            <VaporVhsOsd
              mode={authStatus === "verified" ? "PLAY" : "PAUSE"}
              timestamp="1987-11-22"
              channel={`TRK ${trackingOffset >= 0 ? `+${trackingOffset}` : trackingOffset}`}
            />
          ) : null}
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Neon Club Pass Sign-In + Live Chrome Card Preview */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            {/* Live Holographic Chrome Member Card Preview */}
            <VaporChromeCard accent="magenta" className="relative overflow-hidden p-5">
              {scanDensity !== "off" ? (
                <div
                  aria-hidden="true"
                  className="vap-scanlines pointer-events-none absolute inset-0"
                />
              ) : null}

              <div className="relative z-10">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <VaporBadge tone={activeTier.tone} solid>
                      <VaporIcon icon={Sparkles} size="xs" />
                      <span>{isZh ? activeTier.zh : activeTier.en}</span>
                    </VaporBadge>
                    <span className="vap-mono text-[11px] text-[var(--vap-ink-muted)]">
                      {activeTier.code}
                    </span>
                  </div>
                  <VaporBadge tone={authStatus === "verified" ? "cyan" : "magenta"}>
                    <VaporIcon icon={authStatus === "verified" ? UserCheck : Shield} size="xs" />
                    <span>
                      {authStatus === "verified"
                        ? isZh
                          ? "通行已核验"
                          : "ACCESS GRANTED"
                        : isZh
                          ? "待验证"
                          : "LOCKED"}
                    </span>
                  </VaporBadge>
                </div>

                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="min-w-0">
                    <div className="vap-mono text-[10px] uppercase text-[var(--vap-ink-muted)]">
                      {isZh ? "会员代号" : "CLUB HANDLE"}
                    </div>
                    <div className="vap-display mt-1 truncate text-xl font-black text-[var(--vap-ink)] sm:text-2xl">
                      {handle.trim() || "GUEST_1987"}
                    </div>
                    <div className="vap-mono mt-1 text-[11px] text-[var(--vap-cyan-text)]">
                      ID: VAP-1987-042 · VALID THRU 1999
                    </div>
                  </div>

                  {/* Vector Member Barcode */}
                  <svg viewBox="0 0 110 34" className="h-9 w-28 shrink-0" aria-hidden="true">
                    {[2, 8, 12, 19, 24, 28, 35, 42, 46, 54, 60, 66, 72, 79, 84, 92, 98, 103].map(
                      (x, i) => (
                        <rect
                          key={x}
                          x={x}
                          y="2"
                          width={i % 3 === 0 ? 3 : 1.5}
                          height="30"
                          fill="var(--vap-ink)"
                        />
                      )
                    )}
                  </svg>
                </div>
              </div>
            </VaporChromeCard>

            {/* Sign-In Form */}
            <VaporChromeCard accent="cyan" className="p-5">
              <h2 className="vap-display mb-4 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--vap-ink)]">
                <VaporIcon icon={KeyRound} size="sm" className="text-[var(--vap-cyan-text)]" />
                <span>{isZh ? "签发 / 验证霓虹会员通行证" : "ISSUE / VERIFY NEON CLUB PASS"}</span>
              </h2>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <VaporInput
                  id="vap-handle"
                  type="text"
                  label={isZh ? "街机代号 (HANDLE)" : "ARCADE HANDLE"}
                  value={handle}
                  onChange={(e) => {
                    setHandle(e.target.value);
                    if (handleError) setHandleError(null);
                  }}
                  placeholder="MIAMI_SYNTH_87"
                  error={handleError}
                />

                <VaporInput
                  id="vap-passkey"
                  type="password"
                  label={isZh ? "通行密钥 (PASSKEY)" : "CLUB PASSKEY"}
                  value={passkey}
                  onChange={(e) => {
                    setPasskey(e.target.value);
                    if (passkeyError) setPasskeyError(null);
                  }}
                  placeholder="OUTRUN-1987"
                  error={passkeyError}
                />

                <div className="space-y-1.5">
                  <div className="vap-mono text-[11px] font-semibold uppercase text-[var(--vap-ink-secondary)]">
                    {isZh ? "选择会员等级" : "SELECT MEMBER TIER"}
                  </div>
                  <VaporSegmented
                    value={tier}
                    onChange={setTier}
                    options={[
                      { value: "vip", label: isZh ? "霓虹贵宾" : "ARCADE VIP" },
                      { value: "producer", label: isZh ? "合成制作人" : "PRODUCER" },
                      { value: "driver", label: isZh ? "午夜车手" : "NIGHT DRIVER" },
                    ]}
                  />
                </div>

                {authStatus === "error" ? (
                  <div
                    role="alert"
                    style={{
                      backgroundColor: "var(--vap-magenta-tint)",
                      borderColor: "var(--vap-magenta-border)",
                      color: "var(--vap-magenta-text)",
                    }}
                    className="rounded-[4px] border px-3 py-2 text-xs font-semibold"
                  >
                    {isZh
                      ? "核验未通过：请修正上方标红字段后重试。"
                      : "Verification rejected — fix the highlighted fields above and retry."}
                  </div>
                ) : null}

                {authStatus === "verified" ? (
                  <div
                    role="status"
                    style={{
                      backgroundColor: "var(--vap-cyan-tint)",
                      borderColor: "var(--vap-cyan-border)",
                      color: "var(--vap-cyan-text)",
                    }}
                    className="flex items-center gap-2 rounded-[4px] border px-3 py-2 text-xs font-semibold"
                  >
                    <VaporIcon icon={CheckCircle2} size="xs" />
                    <span>
                      {isZh
                        ? "通行证已激活 · 解锁 FM 88.4 高解析磁带库与街机排行榜。"
                        : "Pass active — FM 88.4 lossless tape vault and leaderboard unlocked."}
                    </span>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2 pt-1">
                  <VaporButton
                    type="submit"
                    variant="magenta"
                    loading={authStatus === "loading"}
                    className="flex-1"
                  >
                    {authStatus !== "loading" ? <VaporIcon icon={Shield} size="xs" /> : null}
                    <span>
                      {authStatus === "loading"
                        ? isZh
                          ? "正在核验磁带密钥…"
                          : "VERIFYING PASS…"
                        : isZh
                          ? "刷新会员通行证"
                          : "ACTIVATE CLUB PASS"}
                    </span>
                  </VaporButton>
                  <VaporButton
                    type="button"
                    variant="chrome"
                    onClick={() => {
                      setAuthStatus("idle");
                      setHandleError(null);
                      setPasskeyError(null);
                    }}
                  >
                    <span>{isZh ? "注销" : "LOCK"}</span>
                  </VaporButton>
                </div>
              </form>
            </VaporChromeCard>
          </div>

          {/* Right Column: CRT & VHS Visual Config Console */}
          <div className="min-w-0 lg:col-span-6">
            <VaporChromeCard accent="gold" className="p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="vap-display inline-flex items-center gap-1.5 text-sm font-bold text-[var(--vap-ink)]">
                  <VaporIcon
                    icon={SlidersHorizontal}
                    size="sm"
                    className="text-[var(--vap-gold-text)]"
                  />
                  <span>{isZh ? "CRT 显像管与 VHS 追踪校准" : "CRT & VHS VISUAL CONFIG"}</span>
                </h2>
                <VaporBadge tone="gold">
                  <VaporIcon icon={Tv} size="xs" />
                  <span>NTSC 60HZ</span>
                </VaporBadge>
              </div>

              <div className="space-y-5">
                {/* Scanline Density */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-[var(--vap-ink)]">
                      {isZh ? "CRT 扫描线强度" : "CRT Scanline Density"}
                    </div>
                    <div className="vap-mono text-[11px] text-[var(--vap-ink-muted)]">
                      {isZh
                        ? "柔化显像管扫描纹，兼顾复古质感与画面通透"
                        : "Softens CRT scanlines while keeping deck telemetry crisp"}
                    </div>
                  </div>
                  <VaporSegmented
                    value={scanDensity}
                    onChange={setScanDensity}
                    options={[
                      { value: "off", label: isZh ? "关闭" : "OFF" },
                      { value: "subtle", label: isZh ? "轻度" : "SUBTLE" },
                      { value: "retro", label: isZh ? "复古" : "RETRO" },
                    ]}
                  />
                </div>

                {/* Horizon Grid Speed */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-[var(--vap-ink)]">
                      {isZh ? "3D 激光地平线速度" : "3D Laser Horizon Speed"}
                    </div>
                    <div className="vap-mono text-[11px] text-[var(--vap-ink-muted)]">
                      MODE: {gridSpeed.toUpperCase()}
                    </div>
                  </div>
                  <VaporSegmented
                    value={gridSpeed}
                    onChange={setGridSpeed}
                    options={[
                      { value: "cruise", label: isZh ? "巡航" : "CRUISE" },
                      { value: "turbo", label: isZh ? "涡轮" : "TURBO" },
                      { value: "paused", label: isZh ? "暂停" : "PAUSED" },
                    ]}
                  />
                </div>

                {/* VHS Tracking Alignment Stepper */}
                <div
                  style={{
                    borderColor: "var(--vap-border)",
                    backgroundColor: "var(--vap-elevated)",
                  }}
                  className="rounded-[6px] border p-3.5"
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="vap-mono text-[11px] font-bold uppercase text-[var(--vap-ink)]">
                      {isZh ? "VHS 磁头追踪微调 (TRACKING)" : "VHS TRACKING ALIGNMENT"}
                    </span>
                    <span className="vap-mono text-xs font-bold text-[var(--vap-cyan-text)]">
                      {trackingOffset >= 0 ? `+${trackingOffset}` : trackingOffset} dB
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <VaporButton
                      size="sm"
                      variant="chrome"
                      onClick={() => setTrackingOffset((v) => Math.max(-6, v - 1))}
                    >
                      <span>-1</span>
                    </VaporButton>
                    <div
                      style={{
                        borderColor: "var(--vap-border-strong)",
                        backgroundColor: "var(--vap-inset)",
                      }}
                      className="h-3 flex-1 overflow-hidden rounded-[2px] border"
                    >
                      <div
                        style={{
                          width: `${((trackingOffset + 6) / 12) * 100}%`,
                          backgroundColor: "var(--vap-cyan-fill)",
                        }}
                        className="h-full"
                      />
                    </div>
                    <VaporButton
                      size="sm"
                      variant="chrome"
                      onClick={() => setTrackingOffset((v) => Math.min(6, v + 1))}
                    >
                      <span>+1</span>
                    </VaporButton>
                  </div>
                </div>

                {/* Hardware Toggle Switches */}
                <div style={{ borderColor: "var(--vap-border)" }} className="divide-y border-t">
                  {[
                    {
                      label: isZh ? "立体声 Dolby B 磁带降噪" : "Stereo Dolby B Tape NR",
                      meta: isZh
                        ? "削减高频底噪并提升合成器温暖感"
                        : "Reduces tape hiss for warm synth playback",
                      checked: dolbyStereo,
                      onChange: setDolbyStereo,
                    },
                    {
                      label: isZh ? "播完自动倒带至 A 面起点" : "Auto-Rewind to Side A Start",
                      meta: isZh
                        ? "磁带结束后自动回卷并待机"
                        : "Rewinds cassette automatically at tape end",
                      checked: autoRewind,
                      onChange: setAutoRewind,
                    },
                    {
                      label: isZh ? "显示 VHS 屏幕时间戳 (OSD)" : "Display VHS OSD Timestamp",
                      meta: isZh
                        ? "在右上角常驻 PLAY ▶ 1987-11-22"
                        : "Pins PLAY ▶ 1987-11-22 telemetry badge",
                      checked: osdStampOn,
                      onChange: setOsdStampOn,
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      style={{ borderColor: "var(--vap-border)" }}
                      className="flex items-center justify-between gap-4 py-3.5"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--vap-ink)]">{row.label}</div>
                        <div className="mt-0.5 text-[11px] text-[var(--vap-ink-muted)]">
                          {row.meta}
                        </div>
                      </div>
                      <VaporSwitch
                        checked={row.checked}
                        onChange={row.onChange}
                        ariaLabel={row.label}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </VaporChromeCard>
          </div>
        </div>
      </div>
    </div>
  );
}
