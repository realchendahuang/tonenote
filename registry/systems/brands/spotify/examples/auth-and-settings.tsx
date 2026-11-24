import {
  Car,
  Check,
  KeyRound,
  Laptop,
  LogOut,
  Mail,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Speaker,
  Volume2,
  Waves,
  X,
} from "lucide-react";
import * as React from "react";
import {
  SpotifyButton,
  SpotifyEqualizerBars,
  SpotifyIcon,
  SpotifyPillFilter,
  SpotifyScrubber,
  SpotifySoundwaveMark,
  SpotifySwitch,
  type SpotifyLocale,
} from "../primitives";

type QualityTier = "auto" | "high" | "very-high" | "lossless";
type EqPresetId = "flat" | "bass" | "vocal" | "acoustic" | "night";
type ConnectDeviceId = "macbook" | "sonos" | "iphone" | "carplay";

const EQ_PRESETS: Record<EqPresetId, { labelZh: string; labelEn: string; bands: number[] }> = {
  flat: { labelZh: "原音均衡", labelEn: "Flat", bands: [52, 52, 52, 52, 52] },
  bass: { labelZh: "深潜低音", labelEn: "Bass Boost", bands: [86, 74, 50, 48, 56] },
  vocal: { labelZh: "通透人声", labelEn: "Vocal", bands: [40, 56, 82, 76, 54] },
  acoustic: { labelZh: "木质不插电", labelEn: "Acoustic", bands: [62, 58, 66, 72, 68] },
  night: { labelZh: "深夜柔和", labelEn: "Late Night", bands: [58, 52, 60, 46, 38] },
};

const EQ_FREQS = ["60Hz", "230Hz", "910Hz", "3.6kHz", "14kHz"];

const CONNECT_DEVICES: {
  id: ConnectDeviceId;
  nameZh: string;
  nameEn: string;
  specZh: string;
  specEn: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}[] = [
  {
    id: "macbook",
    nameZh: "MacBook Pro 工作室音箱",
    nameEn: "MacBook Pro Studio Speakers",
    specZh: "当前设备 · 24-bit / 48kHz",
    specEn: "This device · 24-bit / 48kHz",
    icon: Laptop,
  },
  {
    id: "sonos",
    nameZh: "客厅无线音响",
    nameEn: "Living Room Speaker",
    specZh: "Wi-Fi 无损直连",
    specEn: "Wi-Fi Lossless Connect",
    icon: Speaker,
  },
  {
    id: "iphone",
    nameZh: "随身手机 · 无线耳机",
    nameEn: "Mobile · Wireless Earbuds",
    specZh: "低延迟 AAC 256kbps",
    specEn: "Low-latency AAC 256kbps",
    icon: Smartphone,
  },
  {
    id: "carplay",
    nameZh: "车载无线音频",
    nameEn: "In-Car Wireless Audio",
    specZh: "自动驾驶模式就绪",
    specEn: "Car mode ready",
    icon: Car,
  },
];

export default function SpotifyAuthAndSettings({ locale = "zh" }: { locale?: SpotifyLocale }) {
  const isZh = locale === "zh";

  // Authenticated listener session state
  const [accountName, setAccountName] = React.useState("Lin_Acoustic");
  const [accountEmail, setAccountEmail] = React.useState("lin@soundstage.audio");

  // Audio Quality & Equalizer Preferences
  const [quality, setQuality] = React.useState<QualityTier>("lossless");
  const [crossfadeSec, setCrossfadeSec] = React.useState(6);
  const [normalizeVol, setNormalizeVol] = React.useState(true);
  const [gapless, setGapless] = React.useState(true);
  const [monoAudio, setMonoAudio] = React.useState(false);
  const [eqPreset, setEqPreset] = React.useState<EqPresetId>("acoustic");

  // Multi-device handoff (Spotify Connect) state
  const [activeDevice, setActiveDevice] = React.useState<ConnectDeviceId>("macbook");
  const [transferringTo, setTransferringTo] = React.useState<ConnectDeviceId | null>(null);

  // On-demand Switch Account modal state (eliminates logged-in + logged-out contradiction)
  const [switchModalOpen, setSwitchModalOpen] = React.useState(false);
  const [nextEmail, setNextEmail] = React.useState("");
  const [nextPassword, setNextPassword] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [passwordError, setPasswordError] = React.useState<string | null>(null);
  const [switching, setSwitching] = React.useState(false);
  const [handoffBanner, setHandoffBanner] = React.useState<string | null>(null);

  const activeEq = EQ_PRESETS[eqPreset];

  const qualityOptions: {
    id: QualityTier;
    titleZh: string;
    titleEn: string;
    rate: string;
  }[] = [
    { id: "auto", titleZh: "自动适配", titleEn: "Automatic", rate: "96–320 kbps" },
    { id: "high", titleZh: "高音质", titleEn: "High", rate: "160 kbps Ogg" },
    { id: "very-high", titleZh: "极高音质", titleEn: "Very High", rate: "320 kbps Ogg" },
    { id: "lossless", titleZh: "24-bit 无损", titleEn: "Lossless HiFi", rate: "1411 kbps FLAC" },
  ];

  const handleTransferDevice = (targetId: ConnectDeviceId) => {
    if (targetId === activeDevice || transferringTo) return;
    setTransferringTo(targetId);
    window.setTimeout(() => {
      setActiveDevice(targetId);
      setTransferringTo(null);
      const found = CONNECT_DEVICES.find((d) => d.id === targetId);
      if (found) {
        setHandoffBanner(
          isZh ? `播放已无缝接力至「${found.nameZh}」` : `Playback transferred to ${found.nameEn}`
        );
      }
    }, 340);
  };

  const handleSwitchAccount = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nextEmail.trim();
    const eErr =
      !trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
        ? isZh
          ? "请输入有效的邮箱地址（例如 alex@soundstage.audio）。"
          : "Enter a valid email address (for example, alex@soundstage.audio)."
        : null;
    const pErr =
      nextPassword.trim().length < 6
        ? isZh
          ? "密码长度至少需要 6 位字符。"
          : "Password must be at least 6 characters."
        : null;

    setEmailError(eErr);
    setPasswordError(pErr);
    if (eErr || pErr) return;

    setSwitching(true);
    window.setTimeout(() => {
      const handle = trimmed.split("@")[0] || "Listener";
      setAccountName(handle.charAt(0).toUpperCase() + handle.slice(1));
      setAccountEmail(trimmed);
      setSwitching(false);
      setSwitchModalOpen(false);
      setNextEmail("");
      setNextPassword("");
      setHandoffBanner(
        isZh
          ? `已切换至账户 ${trimmed}，音质与均衡器已同步`
          : `Switched to ${trimmed} · Presets synced`
      );
    }, 340);
  };

  return (
    <div
      style={{ backgroundColor: "var(--spt-bg)", color: "var(--spt-ink)" }}
      className="spt-root relative min-h-full p-4 sm:p-8"
    >
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)]">
        {/* Left: Audio Quality, 5-Band EQ & Playback Preferences */}
        <section className="min-w-0 space-y-5">
          <div className="space-y-1">
            <span
              style={{ color: "var(--spt-green-text)" }}
              className="spt-tabular text-[11px] font-semibold uppercase tracking-wider"
            >
              {isZh ? "声学引擎与播放偏好" : "Audio Engine & Playback Preferences"}
            </span>
            <h1 className="spt-display text-2xl font-extrabold sm:text-3xl">
              {isZh ? "音质与均衡器设置" : "Audio Quality & Equalizer"}
            </h1>
          </div>

          {/* Streaming Quality Selector */}
          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
            }}
            className="min-w-0 space-y-3 rounded-[12px] border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-bold">
                <SpotifyIcon icon={Waves} size="sm" className="text-[var(--spt-green-text)]" />
                <span>{isZh ? "流媒体音质" : "Streaming Quality"}</span>
              </span>
              <span
                style={{
                  backgroundColor: "var(--spt-green-soft)",
                  color: "var(--spt-green-text)",
                }}
                className="spt-tabular rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              >
                {qualityOptions.find((q) => q.id === quality)?.rate}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {qualityOptions.map((opt) => {
                const active = opt.id === quality;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setQuality(opt.id)}
                    style={{
                      backgroundColor: active
                        ? "var(--spt-bg-highlight)"
                        : "var(--spt-bg-elevated)",
                      borderColor: active ? "var(--spt-green)" : "var(--spt-border)",
                    }}
                    className="spt-interactive flex min-w-0 flex-col items-start rounded-[8px] border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spt-green)]"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="truncate text-xs font-bold">
                        {isZh ? opt.titleZh : opt.titleEn}
                      </span>
                      {active ? (
                        <SpotifyIcon
                          icon={Check}
                          size="xs"
                          className="text-[var(--spt-green-text)]"
                        />
                      ) : null}
                    </div>
                    <span
                      style={{ color: "var(--spt-ink-muted)" }}
                      className="spt-tabular mt-1 text-[11px]"
                    >
                      {opt.rate}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 5-Band EQ Preset Visualizer */}
          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
            }}
            className="min-w-0 space-y-4 rounded-[12px] border p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-bold">
                <SpotifyIcon
                  icon={SlidersHorizontal}
                  size="sm"
                  className="text-[var(--spt-green-text)]"
                />
                <span>{isZh ? "5 段声学均衡器" : "5-Band Acoustic Equalizer"}</span>
              </span>
              <span style={{ color: "var(--spt-ink-muted)" }} className="text-xs font-medium">
                {isZh ? activeEq.labelZh : activeEq.labelEn}
              </span>
            </div>

            <SpotifyPillFilter
              value={eqPreset}
              onChange={setEqPreset}
              options={(Object.keys(EQ_PRESETS) as EqPresetId[]).map((key) => ({
                value: key,
                label: isZh ? EQ_PRESETS[key].labelZh : EQ_PRESETS[key].labelEn,
              }))}
            />

            <div
              style={{
                backgroundColor: "var(--spt-bg-elevated)",
                borderColor: "var(--spt-border)",
              }}
              className="grid grid-cols-5 gap-3 rounded-[10px] border p-4"
            >
              {activeEq.bands.map((val, idx) => (
                <div key={EQ_FREQS[idx]} className="flex min-w-0 flex-col items-center gap-2">
                  <div
                    style={{ backgroundColor: "var(--spt-track-rail)" }}
                    className="relative flex h-24 w-2.5 items-end overflow-hidden rounded-full"
                  >
                    <div
                      style={{
                        height: `${val}%`,
                        backgroundColor: "var(--spt-green)",
                        transition: "height 240ms var(--spt-ease-out)",
                      }}
                      className="w-full rounded-full"
                    />
                  </div>
                  <span
                    style={{ color: "var(--spt-ink-muted)" }}
                    className="spt-tabular text-[10px]"
                  >
                    {EQ_FREQS[idx]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Playback Controls & Crossfade */}
          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
            }}
            className="min-w-0 space-y-4 rounded-[12px] border p-5"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold">
                  <SpotifyIcon icon={Volume2} size="xs" className="text-[var(--spt-green-text)]" />
                  <span>{isZh ? "曲目淡入淡出（Crossfade）" : "Track Crossfade"}</span>
                </span>
                <span style={{ color: "var(--spt-green-text)" }} className="spt-tabular font-bold">
                  {crossfadeSec}s
                </span>
              </div>
              <SpotifyScrubber
                value={crossfadeSec}
                max={12}
                accentGreen
                onChange={setCrossfadeSec}
                ariaLabel={isZh ? "淡入淡出秒数" : "Crossfade duration"}
              />
            </div>

            <div style={{ borderColor: "var(--spt-border)" }} className="space-y-3 border-t pt-3.5">
              {[
                {
                  id: "norm",
                  titleZh: "响度平衡（Normalize Volume）",
                  titleEn: "Normalize Volume",
                  descZh: "统一所有专辑的响度基线，避免换歌突兀",
                  descEn: "Keep perceived loudness consistent across every album",
                  checked: normalizeVol,
                  onChange: setNormalizeVol,
                },
                {
                  id: "gap",
                  titleZh: "无缝衔接（Gapless Playback）",
                  titleEn: "Gapless Playback",
                  descZh: "现场演出与概念专辑曲目间零静音停顿",
                  descEn: "Zero silence between live concert and album tracks",
                  checked: gapless,
                  onChange: setGapless,
                },
                {
                  id: "mono",
                  titleZh: "单声道合并（Mono Audio）",
                  titleEn: "Mono Audio",
                  descZh: "左右声道输出一致，适合单耳佩戴耳机",
                  descEn: "Mirror left and right channels for single-ear listening",
                  checked: monoAudio,
                  onChange: setMonoAudio,
                },
              ].map((row) => (
                <div key={row.id} className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-bold">{isZh ? row.titleZh : row.titleEn}</div>
                    <div style={{ color: "var(--spt-ink-muted)" }} className="text-[11px]">
                      {isZh ? row.descZh : row.descEn}
                    </div>
                  </div>
                  <SpotifySwitch
                    checked={row.checked}
                    onChange={row.onChange}
                    ariaLabel={isZh ? row.titleZh : row.titleEn}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right: Signed-In Account Overview + Live Device Handoff (Connect) */}
        <aside className="min-w-0 space-y-5">
          {/* Active Listener Account & Plan Card */}
          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
              boxShadow: "var(--spt-card-shadow)",
            }}
            className="min-w-0 space-y-4 rounded-[14px] border p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <SpotifySoundwaveMark className="h-11 w-11" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="spt-display truncate text-lg font-extrabold">{accountName}</h2>
                    <span
                      style={{
                        backgroundColor: "var(--spt-green)",
                        color: "var(--spt-on-green)",
                      }}
                      className="rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase"
                    >
                      Premium HiFi
                    </span>
                  </div>
                  <div style={{ color: "var(--spt-ink-muted)" }} className="truncate text-xs">
                    {accountEmail}
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--spt-bg-elevated)",
                borderColor: "var(--spt-border)",
              }}
              className="grid grid-cols-3 gap-2 rounded-[10px] border p-3 text-center"
            >
              <div>
                <div className="spt-tabular text-sm font-extrabold">24-bit</div>
                <div style={{ color: "var(--spt-ink-muted)" }} className="text-[10.5px]">
                  {isZh ? "无损音质" : "Lossless"}
                </div>
              </div>
              <div>
                <div className="spt-tabular text-sm font-extrabold">4 / 5</div>
                <div style={{ color: "var(--spt-ink-muted)" }} className="text-[10.5px]">
                  {isZh ? "已登录设备" : "Devices"}
                </div>
              </div>
              <div>
                <div className="spt-tabular text-sm font-extrabold">12.4 GB</div>
                <div style={{ color: "var(--spt-ink-muted)" }} className="text-[10.5px]">
                  {isZh ? "离线曲库" : "Offline"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <SpotifyButton
                variant="surface"
                size="sm"
                className="flex-1"
                onClick={() => {
                  setEmailError(null);
                  setPasswordError(null);
                  setSwitchModalOpen(true);
                }}
              >
                <SpotifyIcon icon={LogOut} size="xs" />
                <span>{isZh ? "切换账户" : "Switch Account"}</span>
              </SpotifyButton>
              <SpotifyButton
                variant="green"
                size="sm"
                className="flex-1"
                onClick={() =>
                  setHandoffBanner(
                    isZh
                      ? "所有歌单与 5 段均衡器偏好已同步至云端"
                      : "All playlists & 5-band EQ presets synced to cloud"
                  )
                }
              >
                <SpotifyIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "立即同步偏好" : "Sync Now"}</span>
              </SpotifyButton>
            </div>
          </div>

          {/* Live Multi-Device Handoff (Connect) */}
          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
            }}
            className="min-w-0 space-y-3.5 rounded-[14px] border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-bold">
                <SpotifyEqualizerBars playing />
                <span>{isZh ? "设备接力播放（Connect）" : "Connect to a Device"}</span>
              </span>
              <span
                style={{ color: "var(--spt-green-text)" }}
                className="text-[11px] font-semibold"
              >
                {isZh ? "实时在线" : "Live"}
              </span>
            </div>

            <div className="space-y-2">
              {CONNECT_DEVICES.map((dev) => {
                const isCurrent = activeDevice === dev.id;
                const isTransferring = transferringTo === dev.id;
                return (
                  <button
                    key={dev.id}
                    type="button"
                    disabled={Boolean(transferringTo)}
                    onClick={() => handleTransferDevice(dev.id)}
                    style={{
                      backgroundColor: isCurrent
                        ? "var(--spt-bg-highlight)"
                        : "var(--spt-bg-elevated)",
                      borderColor: isCurrent ? "var(--spt-green-border)" : "var(--spt-border)",
                    }}
                    className="spt-interactive flex w-full min-w-0 items-center justify-between gap-3 rounded-[10px] border px-3.5 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spt-green)] disabled:opacity-60"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <SpotifyIcon
                        icon={dev.icon}
                        size="md"
                        className={
                          isCurrent ? "text-[var(--spt-green-text)]" : "text-[var(--spt-ink-muted)]"
                        }
                      />
                      <div className="min-w-0">
                        <div
                          style={{ color: isCurrent ? "var(--spt-green-text)" : "var(--spt-ink)" }}
                          className="truncate text-xs font-bold"
                        >
                          {isZh ? dev.nameZh : dev.nameEn}
                        </div>
                        <div
                          style={{ color: "var(--spt-ink-muted)" }}
                          className="truncate text-[11px]"
                        >
                          {isTransferring
                            ? isZh
                              ? "正在接力播放流…"
                              : "Transferring stream..."
                            : isZh
                              ? dev.specZh
                              : dev.specEn}
                        </div>
                      </div>
                    </div>
                    {isCurrent ? (
                      <SpotifyEqualizerBars playing />
                    ) : (
                      <span
                        style={{ color: "var(--spt-ink-muted)" }}
                        className="shrink-0 text-[11px] font-semibold"
                      >
                        {isZh ? "切换" : "Switch"}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {handoffBanner ? (
              <div
                style={{
                  backgroundColor: "var(--spt-green-soft)",
                  borderColor: "var(--spt-green-border)",
                  color: "var(--spt-green-text)",
                }}
                className="flex items-center gap-2 rounded-[8px] border px-3 py-2 text-xs font-semibold"
              >
                <SpotifyIcon icon={Check} size="xs" />
                <span className="truncate">{handoffBanner}</span>
              </div>
            ) : null}
          </div>
        </aside>
      </div>

      {/* On-Demand Switch Account / Sign-In Modal Overlay */}
      {switchModalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="spt-switch-modal-title"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.72)" }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border-strong)",
              boxShadow: "var(--spt-card-shadow)",
            }}
            className="w-full max-w-md space-y-5 rounded-[16px] border p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2.5">
                <SpotifySoundwaveMark className="h-8 w-8" />
                <div>
                  <h2 id="spt-switch-modal-title" className="spt-display text-lg font-extrabold">
                    {isZh ? "切换声场账户" : "Switch Listener Account"}
                  </h2>
                  <p style={{ color: "var(--spt-ink-muted)" }} className="text-[11px]">
                    {isZh
                      ? "输入其他账号凭证或使用通行密钥快速切换"
                      : "Sign in with another account or Passkey"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label={isZh ? "关闭弹窗" : "Close dialog"}
                onClick={() => setSwitchModalOpen(false)}
                style={{ color: "var(--spt-ink-muted)" }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[var(--spt-bg-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spt-green)]"
              >
                <SpotifyIcon icon={X} size="sm" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <SpotifyButton
                variant="surface"
                size="sm"
                onClick={() => {
                  setAccountName("Studio_Passkey");
                  setAccountEmail("passkey@soundstage.audio");
                  setSwitchModalOpen(false);
                  setHandoffBanner(
                    isZh
                      ? "已通过通行密钥切换至 Studio_Passkey"
                      : "Switched to Studio_Passkey via Passkey"
                  );
                }}
              >
                <SpotifyIcon icon={KeyRound} size="xs" />
                <span>Passkey</span>
              </SpotifyButton>
              <SpotifyButton
                variant="surface"
                size="sm"
                onClick={() => {
                  setAccountName("Family_Host");
                  setAccountEmail("family@soundstage.audio");
                  setSwitchModalOpen(false);
                  setHandoffBanner(
                    isZh ? "已通过 SSO 切换至 Family_Host" : "Switched to Family_Host via SSO"
                  );
                }}
              >
                <SpotifyIcon icon={ShieldCheck} size="xs" />
                <span>Apple / SSO</span>
              </SpotifyButton>
            </div>

            <form onSubmit={handleSwitchAccount} noValidate className="space-y-3.5">
              <div className="space-y-1.5">
                <label htmlFor="spt-switch-email" className="block text-xs font-bold">
                  {isZh ? "邮箱地址" : "Email address"}
                </label>
                <div
                  style={{
                    backgroundColor: "var(--spt-bg-elevated)",
                    borderColor: emailError ? "var(--spt-coral)" : "var(--spt-border-strong)",
                  }}
                  className="flex h-10 items-center gap-2 rounded-[8px] border px-3"
                >
                  <SpotifyIcon icon={Mail} size="xs" className="text-[var(--spt-ink-muted)]" />
                  <input
                    id="spt-switch-email"
                    type="email"
                    value={nextEmail}
                    onChange={(e) => {
                      setNextEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    placeholder="alex@soundstage.audio"
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? "spt-switch-email-err" : undefined}
                    style={{ color: "var(--spt-ink)" }}
                    className="w-full min-w-0 bg-transparent text-xs focus-visible:outline-none"
                  />
                </div>
                {emailError ? (
                  <p
                    id="spt-switch-email-err"
                    role="alert"
                    style={{ color: "var(--spt-coral)" }}
                    className="text-xs font-semibold"
                  >
                    {emailError}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="spt-switch-pass" className="block text-xs font-bold">
                  {isZh ? "账户密码" : "Password"}
                </label>
                <input
                  id="spt-switch-pass"
                  type="password"
                  value={nextPassword}
                  onChange={(e) => {
                    setNextPassword(e.target.value);
                    if (passwordError) setPasswordError(null);
                  }}
                  placeholder="••••••••••••"
                  aria-invalid={Boolean(passwordError)}
                  aria-describedby={passwordError ? "spt-switch-pass-err" : undefined}
                  style={{
                    backgroundColor: "var(--spt-bg-elevated)",
                    borderColor: passwordError ? "var(--spt-coral)" : "var(--spt-border-strong)",
                    color: "var(--spt-ink)",
                  }}
                  className="h-10 w-full rounded-[8px] border px-3 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spt-green)]"
                />
                {passwordError ? (
                  <p
                    id="spt-switch-pass-err"
                    role="alert"
                    style={{ color: "var(--spt-coral)" }}
                    className="text-xs font-semibold"
                  >
                    {passwordError}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <SpotifyButton
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                  onClick={() => setSwitchModalOpen(false)}
                >
                  <span>{isZh ? "取消" : "Cancel"}</span>
                </SpotifyButton>
                <SpotifyButton
                  type="submit"
                  variant="green"
                  size="sm"
                  loading={switching}
                  className="flex-1"
                >
                  <span>
                    {switching
                      ? isZh
                        ? "正在切换…"
                        : "Switching..."
                      : isZh
                        ? "确认切换账户"
                        : "Confirm Switch"}
                  </span>
                </SpotifyButton>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
