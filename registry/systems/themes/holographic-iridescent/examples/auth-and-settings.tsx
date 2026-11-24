import {
  Bell,
  Check,
  Disc3,
  Headphones,
  KeyRound,
  ShieldCheck,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  HlgAngleSwitcher,
  HlgBadge,
  HlgButton,
  HlgFoilTiltCard,
  HlgIcon,
  HlgInput,
  HlgPrismCard,
  HlgPrismMark,
  HlgTabs,
  HlgToggle,
  HlgVinylDisc,
  hlgAngleClass,
  type HlgAngleId,
  type HlgLocale,
} from "../primitives";

type MemberTier = "founding" | "club" | "archivist";
type RoomProfile = "nearfield" | "lounge" | "cans";

export default function HolographicIridescentAuthAndSettings({
  locale = "zh",
}: {
  locale?: HlgLocale;
}) {
  const isZh = locale === "zh";
  const [angle, setAngle] = React.useState<HlgAngleId>("prism");
  const [passTiltDeg, setPassTiltDeg] = React.useState(45);
  const [collectorHandle, setCollectorHandle] = React.useState("A. TAKAHASHI // #042");
  const [tier, setTier] = React.useState<MemberTier>("founding");
  const [passkey, setPasskey] = React.useState("PRSM-FOIL-0428");
  const [keyError, setKeyError] = React.useState<string | undefined>(undefined);
  const [unlocked, setUnlocked] = React.useState(true);

  const [turntableStrobe, setTurntableStrobe] = React.useState(true);
  const [foilSheenMotion, setFoilSheenMotion] = React.useState(true);
  const [binauralTracking, setBinauralTracking] = React.useState(true);
  const [dropAlerts, setDropAlerts] = React.useState(true);
  const [roomProfile, setRoomProfile] = React.useState<RoomProfile>("lounge");

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passkey.trim();
    if (!trimmed.startsWith("PRSM-") || trimmed.length < 10) {
      setUnlocked(false);
      setKeyError(
        isZh
          ? "藏家凭证无效：必须以 PRSM- 开头且长度不少于 10 位。"
          : "Invalid collector passkey: must start with PRSM- and be at least 10 characters."
      );
      return;
    }
    setKeyError(undefined);
    setUnlocked(true);
  };

  const tierLabel =
    tier === "founding"
      ? isZh
        ? "创始黑胶藏家"
        : "FOUNDING COLLECTOR"
      : tier === "club"
        ? isZh
          ? "限量压片会籍"
          : "PRESSING CLUB"
        : isZh
          ? "声场母带馆员"
          : "SPATIAL ARCHIVIST";

  const roomLabel =
    roomProfile === "nearfield"
      ? isZh
        ? "近场监听音箱"
        : "Nearfield Monitors"
      : roomProfile === "lounge"
        ? isZh
          ? "黑胶客厅声场"
          : "Vinyl Listening Lounge"
        : isZh
          ? "开放式参考耳机"
          : "Reference Headphones";

  return (
    <div className={`hlg-root ${hlgAngleClass(angle)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        {/* Top Collector Access Header */}
        <HlgPrismCard active shimmer={foilSheenMotion}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <HlgPrismMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="hlg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                  PRISMA PRESS // COLLECTOR VAULT & LISTENING ROOM
                </div>
                <h1 className="hlg-display text-[22px] font-bold text-[var(--hlg-ink)] sm:text-[26px]">
                  {isZh ? "藏家金库凭证与听音室偏好" : "Collector Vault Passkey & Room Settings"}
                </h1>
              </div>
            </div>
            <HlgAngleSwitcher
              angle={angle}
              onChange={(next) => {
                setAngle(next);
                setPassTiltDeg(next === "prism" ? 45 : 135);
              }}
              locale={locale}
            />
          </div>
        </HlgPrismCard>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 6 cols: Collector Vault Passkey Gate + Live Interactive Foil Membership Pass */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <HlgPrismCard active={unlocked} shimmer={foilSheenMotion}>
              <form onSubmit={handleAuthorize} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <HlgIcon icon={KeyRound} size="sm" className="text-[var(--hlg-angle-text)]" />
                    <h2 className="hlg-display text-[17px] font-bold text-[var(--hlg-ink)]">
                      {isZh ? "典藏金库凭证验证" : "Collector Vault Passkey Gate"}
                    </h2>
                  </div>
                  <HlgBadge tone={unlocked ? "mint" : "muted"}>
                    {unlocked ? (isZh ? "金库已解锁" : "VAULT OPEN") : isZh ? "未验证" : "LOCKED"}
                  </HlgBadge>
                </div>

                <div className="space-y-1.5">
                  <div className="hlg-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--hlg-ink-sub)] uppercase">
                    {isZh ? "藏家会籍等级" : "MEMBERSHIP TIER"}
                  </div>
                  <HlgTabs
                    value={tier}
                    onChange={setTier}
                    items={[
                      { id: "founding", label: isZh ? "创始藏家" : "FOUNDING" },
                      { id: "club", label: isZh ? "黑胶会籍" : "PRESS CLUB" },
                      { id: "archivist", label: isZh ? "声场馆员" : "ARCHIVIST" },
                    ]}
                  />
                </div>

                <HlgInput
                  id="hlg-collector-handle"
                  label={isZh ? "藏家署名与编号" : "COLLECTOR HANDLE"}
                  value={collectorHandle}
                  onChange={(e) => setCollectorHandle(e.target.value)}
                  helper={
                    isZh
                      ? "同步印刻于实体烫箔会员卡与限量版号预订清单"
                      : "Embossed onto your membership foil pass and numbered vinyl reservations"
                  }
                />

                <HlgInput
                  id="hlg-vault-passkey"
                  label={isZh ? "金库凭证密钥（PRSM-*）" : "VAULT PASSKEY (PRSM-*)"}
                  value={passkey}
                  onChange={(e) => {
                    setPasskey(e.target.value);
                    if (keyError) setKeyError(undefined);
                  }}
                  error={keyError}
                  helper={
                    isZh
                      ? "输入随实体唱片附赠的 PRSM- 凭证码，解锁 24/192 空间母带与优先购。"
                      : "Enter the PRSM- passkey printed inside your foil sleeve for spatial masters and early drops."
                  }
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  <HlgButton type="submit" variant="primary">
                    <HlgIcon icon={ShieldCheck} size="xs" />
                    <span>{isZh ? "核验金库凭证" : "Verify Passkey"}</span>
                  </HlgButton>
                  <HlgButton
                    variant="outline"
                    onClick={() => {
                      setPasskey("PRSM-FOIL-0428");
                      setKeyError(undefined);
                      setUnlocked(true);
                    }}
                  >
                    {isZh ? "填入示例凭证" : "Fill Sample Key"}
                  </HlgButton>
                  <HlgButton
                    variant="ghost"
                    onClick={() => {
                      setPasskey("OLD-KEY");
                      setUnlocked(false);
                      setKeyError(
                        isZh
                          ? "藏家凭证无效：必须以 PRSM- 开头且长度不少于 10 位。"
                          : "Invalid collector passkey: must start with PRSM- and be at least 10 characters."
                      );
                    }}
                  >
                    {isZh ? "模拟失效码" : "Try Invalid Key"}
                  </HlgButton>
                </div>

                {unlocked ? (
                  <div
                    role="status"
                    className="hlg-deck flex items-center gap-2 border-[var(--hlg-mint)] px-3.5 py-2.5 text-[12.5px] font-medium text-[var(--hlg-mint-text)]"
                  >
                    <HlgIcon icon={Check} size="sm" className="shrink-0" />
                    <span>
                      {isZh
                        ? `金库权限已激活：${collectorHandle || "A. TAKAHASHI"} 享有 48 小时限量压片优先预留权。`
                        : `Access verified: ${collectorHandle || "A. TAKAHASHI"} holds 48-hour early foil drop priority.`}
                    </span>
                  </div>
                ) : null}
              </form>
            </HlgPrismCard>

            {/* Live Interactive Collector Membership Foil Pass Preview */}
            <HlgFoilTiltCard
              angleDeg={passTiltDeg}
              onAngleChange={(deg) => setPassTiltDeg(deg)}
              shimmer={foilSheenMotion}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <HlgIcon icon={Sparkles} size="xs" className="text-[var(--hlg-angle-text)]" />
                  <span className="hlg-mono text-[10.5px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                    {isZh ? "实时藏家全息箔片会员卡" : "COLLECTOR MEMBERSHIP FOIL PASS"}
                  </span>
                </div>
                <HlgBadge tone={unlocked ? "mint" : "warn"}>
                  {unlocked ? (isZh ? "有效通证" : "ACTIVE PASS") : isZh ? "待验证" : "PENDING"}
                </HlgBadge>
              </div>

              <div className="hlg-chamber flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 space-y-2">
                  <div className="hlg-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--hlg-iris-text)] uppercase">
                    {tierLabel}
                  </div>
                  <div className="hlg-display truncate text-[20px] font-bold text-[var(--hlg-ink)]">
                    {collectorHandle.trim() || "A. TAKAHASHI // #042"}
                  </div>
                  <div className="hlg-mono text-[11.5px] font-semibold text-[var(--hlg-angle-text)]">
                    KEY: {passkey.trim() || "PRSM-UNASSIGNED"}
                  </div>
                  <div
                    style={{ backgroundImage: "var(--hlg-active-border-grad)" }}
                    className="h-1.5 w-44 max-w-full rounded-full"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <HlgBadge tone="prism">{roomLabel}</HlgBadge>
                    <HlgBadge tone="muted">θ={passTiltDeg}°</HlgBadge>
                  </div>
                </div>

                <HlgVinylDisc
                  spinning={turntableStrobe && unlocked}
                  foilAngleDeg={passTiltDeg}
                  catalogCode={passkey.trim().slice(0, 8) || "PRSM-042"}
                  rpm={binauralTracking ? "360° 3D" : "STEREO"}
                  className="h-28 w-28 shrink-0 self-center"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="hlg-mono text-[var(--hlg-ink-muted)]">
                  {isZh
                    ? "移动光标可预览全息箔卡倾角折射"
                    : "Hover across pass to tilt holographic foil sheen"}
                </span>
                <span className="hlg-mono font-semibold text-[var(--hlg-mint-text)]">
                  {dropAlerts
                    ? isZh
                      ? "开售提醒已开启"
                      : "DROP ALERTS ON"
                    : isZh
                      ? "提醒已静音"
                      : "ALERTS MUTED"}
                </span>
              </div>
            </HlgFoilTiltCard>
          </div>

          {/* Right 6 cols: Listening Room & Foil Display Preferences */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <HlgPrismCard active shimmer={foilSheenMotion} className="space-y-4">
              <div className="flex items-center gap-2">
                <HlgIcon icon={Sliders} size="sm" className="text-[var(--hlg-angle-text)]" />
                <h2 className="hlg-display text-[17px] font-bold text-[var(--hlg-ink)]">
                  {isZh ? "听音室声场与箔面显示偏好" : "Listening Room & Foil Preferences"}
                </h2>
              </div>

              <div className="space-y-2.5">
                <HlgToggle
                  label={isZh ? "唱盘频闪灯环与转盘动画" : "Turntable Strobe & Platter Spin"}
                  description={
                    isZh
                      ? "控制会员卡与试听台的 45 RPM 黑胶唱盘旋转状态"
                      : "Controls live 45 RPM turntable platter spin across the studio"
                  }
                  checked={turntableStrobe}
                  onChange={setTurntableStrobe}
                />
                <HlgToggle
                  label={isZh ? "封套虹彩流光质感" : "Foil Sheen Motion"}
                  description={
                    isZh
                      ? "在典藏卡片与会员箔卡背景启用柔和折射光晕"
                      : "Enables grazing holographic sheen behind collector cards and passes"
                  }
                  checked={foilSheenMotion}
                  onChange={setFoilSheenMotion}
                />
                <HlgToggle
                  label={isZh ? "双耳全景头部空间追踪" : "Binaural Head-Tracking"}
                  description={
                    isZh
                      ? "试听 24/192 母带时随佩戴方向实时锁定乐器结像方位"
                      : "Anchors virtual studio soundstage when auditioning 24/192 spatial masters"
                  }
                  checked={binauralTracking}
                  onChange={setBinauralTracking}
                />
                <HlgToggle
                  label={isZh ? "限量箔压发行开售提醒" : "Limited Drop Alerts"}
                  description={
                    isZh
                      ? "新批次全息彩胶与白标试片开放预订前 30 分钟优先推送"
                      : "Notify 30 minutes before numbered foil pressings and test cuts open"
                  }
                  checked={dropAlerts}
                  onChange={setDropAlerts}
                />
              </div>

              <div className="space-y-2 border-t border-[var(--hlg-border-faint)] pt-3.5">
                <div className="hlg-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                  {isZh ? "听音设备声学配置" : "ACOUSTIC PLAYBACK PROFILE"}
                </div>
                <HlgTabs
                  value={roomProfile}
                  onChange={setRoomProfile}
                  items={[
                    { id: "nearfield", label: isZh ? "近场监听" : "NEARFIELD" },
                    { id: "lounge", label: isZh ? "黑胶客厅" : "LOUNGE" },
                    { id: "cans", label: isZh ? "参考耳机" : "HEADPHONES" },
                  ]}
                />
              </div>
            </HlgPrismCard>

            {/* Live Studio Hardware Status Card */}
            <HlgPrismCard>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <HlgIcon icon={Headphones} size="sm" className="text-[var(--hlg-angle-text)]" />
                  <h2 className="hlg-display text-[16px] font-bold text-[var(--hlg-ink)]">
                    {isZh ? "当前听音室校准摘要" : "Active Room Calibration"}
                  </h2>
                </div>
                <HlgBadge tone="angle">24-BIT / 192 KHZ</HlgBadge>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="hlg-deck flex items-center gap-2.5 p-3">
                  <HlgIcon
                    icon={Disc3}
                    size="md"
                    className="shrink-0 text-[var(--hlg-prism-text)]"
                  />
                  <div className="min-w-0">
                    <div className="hlg-mono text-[10px] text-[var(--hlg-ink-muted)] uppercase">
                      {isZh ? "唱盘频闪" : "STROBE"}
                    </div>
                    <div className="text-[12.5px] font-semibold text-[var(--hlg-ink)]">
                      {turntableStrobe
                        ? isZh
                          ? "45 RPM 同步锁定"
                          : "45 RPM Quartz Lock"
                        : isZh
                          ? "静止检视态"
                          : "Static Deck"}
                    </div>
                  </div>
                </div>

                <div className="hlg-deck flex items-center gap-2.5 p-3">
                  <HlgIcon icon={Bell} size="md" className="shrink-0 text-[var(--hlg-opal-text)]" />
                  <div className="min-w-0">
                    <div className="hlg-mono text-[10px] text-[var(--hlg-ink-muted)] uppercase">
                      {isZh ? "下一波限量发行" : "NEXT DROP"}
                    </div>
                    <div className="text-[12.5px] font-semibold text-[var(--hlg-ink)]">
                      {dropAlerts
                        ? isZh
                          ? "PRSM-056 · 周五 20:00"
                          : "PRSM-056 · Fri 20:00"
                        : isZh
                          ? "已暂缓推送"
                          : "Notifications Paused"}
                    </div>
                  </div>
                </div>
              </div>
            </HlgPrismCard>
          </div>
        </div>
      </div>
    </div>
  );
}
