import * as React from "react";
import {
  Check,
  KeyRound,
  Mail,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  Waves,
} from "lucide-react";
import {
  SpotifyButton,
  SpotifyIcon,
  SpotifyPillFilter,
  SpotifyScrubber,
  SpotifySoundwaveMark,
  SpotifySwitch,
  type SpotifyLocale,
} from "../primitives";

type QualityTier = "auto" | "high" | "very-high" | "lossless";
type EqPresetId = "flat" | "bass" | "vocal" | "acoustic" | "night";

const EQ_PRESETS: Record<EqPresetId, { labelZh: string; labelEn: string; bands: number[] }> = {
  flat: { labelZh: "原音均衡", labelEn: "Flat", bands: [52, 52, 52, 52, 52] },
  bass: { labelZh: "深潜低音", labelEn: "Bass Boost", bands: [86, 74, 50, 48, 56] },
  vocal: { labelZh: "通透人声", labelEn: "Vocal", bands: [40, 56, 82, 76, 54] },
  acoustic: { labelZh: "木质不插电", labelEn: "Acoustic", bands: [62, 58, 66, 72, 68] },
  night: { labelZh: "深夜柔和", labelEn: "Late Night", bands: [58, 52, 60, 46, 38] },
};

const EQ_FREQS = ["60Hz", "230Hz", "910Hz", "3.6kHz", "14kHz"];

export default function SpotifyAuthAndSettings({ locale = "zh" }: { locale?: SpotifyLocale }) {
  const isZh = locale === "zh";

  const [quality, setQuality] = React.useState<QualityTier>("lossless");
  const [crossfadeSec, setCrossfadeSec] = React.useState(6);
  const [normalizeVol, setNormalizeVol] = React.useState(true);
  const [gapless, setGapless] = React.useState(true);
  const [monoAudio, setMonoAudio] = React.useState(false);
  const [eqPreset, setEqPreset] = React.useState<EqPresetId>("acoustic");

  const [email, setEmail] = React.useState("studio@soundstage.audio");
  const [signedIn, setSignedIn] = React.useState(false);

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

  return (
    <div
      style={{ backgroundColor: "var(--spt-bg)", color: "var(--spt-ink)" }}
      className="spt-root min-h-full p-4 sm:p-8"
    >
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)]">
        {/* Left: Audio Quality, Crossfade & 5-Band EQ Preferences */}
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
                      backgroundColor: active ? "var(--spt-bg-highlight)" : "var(--spt-bg-elevated)",
                      borderColor: active ? "var(--spt-green)" : "var(--spt-border)",
                    }}
                    className="spt-interactive flex min-w-0 flex-col items-start rounded-[8px] border p-3 text-left"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="truncate text-xs font-bold">
                        {isZh ? opt.titleZh : opt.titleEn}
                      </span>
                      {active ? (
                        <SpotifyIcon icon={Check} size="xs" className="text-[var(--spt-green-text)]" />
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
                <SpotifyIcon icon={SlidersHorizontal} size="sm" className="text-[var(--spt-green-text)]" />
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
                  <span style={{ color: "var(--spt-ink-muted)" }} className="spt-tabular text-[10px]">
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

            <div
              style={{ borderColor: "var(--spt-border)" }}
              className="space-y-3 border-t pt-3.5"
            >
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

        {/* Right: Charcoal Pill Account Sign-In & HiFi Plan Card */}
        <aside className="min-w-0 space-y-5">
          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
              boxShadow: "var(--spt-card-shadow)",
            }}
            className="min-w-0 space-y-5 rounded-[14px] border p-6"
          >
            <div className="flex flex-col items-center space-y-2 text-center">
              <SpotifySoundwaveMark className="h-10 w-10" />
              <h2 className="spt-display text-xl font-extrabold">
                {isZh ? "登录你的声场账号" : "Log in to SoundStage"}
              </h2>
              <p style={{ color: "var(--spt-ink-muted)" }} className="text-xs">
                {isZh
                  ? "跨桌面端、移动端与车载设备实时接力播放"
                  : "Sync playlists, lossless presets, and playback across devices"}
              </p>
            </div>

            <div className="space-y-2.5">
              <SpotifyButton
                variant="surface"
                size="md"
                className="w-full"
                onClick={() => setSignedIn(true)}
              >
                <SpotifyIcon icon={KeyRound} size="sm" />
                <span>{isZh ? "使用通行密钥 Passkey 登录" : "Continue with Passkey"}</span>
              </SpotifyButton>
              <SpotifyButton
                variant="surface"
                size="md"
                className="w-full"
                onClick={() => setSignedIn(true)}
              >
                <SpotifyIcon icon={ShieldCheck} size="sm" />
                <span>{isZh ? "使用 Apple / 团队 SSO 登录" : "Continue with SSO"}</span>
              </SpotifyButton>
            </div>

            <div className="flex items-center gap-3">
              <span style={{ backgroundColor: "var(--spt-border)" }} className="h-px flex-1" />
              <span style={{ color: "var(--spt-ink-muted)" }} className="text-[11px] font-semibold">
                {isZh ? "或通过邮箱" : "or email"}
              </span>
              <span style={{ backgroundColor: "var(--spt-border)" }} className="h-px flex-1" />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSignedIn(true);
              }}
              className="space-y-3"
            >
              <div className="space-y-1.5">
                <label
                  htmlFor="spt-email-input"
                  className="block text-xs font-bold"
                >
                  {isZh ? "邮箱地址或用户名" : "Email or username"}
                </label>
                <div
                  style={{
                    backgroundColor: "var(--spt-bg-elevated)",
                    borderColor: "var(--spt-border-strong)",
                  }}
                  className="flex h-10 items-center gap-2 rounded-[8px] border px-3"
                >
                  <SpotifyIcon icon={Mail} size="xs" className="text-[var(--spt-ink-muted)]" />
                  <input
                    id="spt-email-input"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSignedIn(false);
                    }}
                    style={{ color: "var(--spt-ink)" }}
                    className="w-full min-w-0 bg-transparent text-xs outline-none"
                  />
                </div>
              </div>

              <SpotifyButton type="submit" variant="green" size="md" className="w-full">
                <span>
                  {signedIn
                    ? isZh
                      ? "已验证 · 正在同步音乐库"
                      : "Verified · Syncing Library"
                    : isZh
                      ? "继续登录"
                      : "Log In"}
                </span>
              </SpotifyButton>
            </form>

            {signedIn ? (
              <div
                style={{
                  backgroundColor: "var(--spt-green-soft)",
                  borderColor: "var(--spt-green-border)",
                  color: "var(--spt-green-text)",
                }}
                className="flex items-center gap-2 rounded-[8px] border px-3 py-2 text-xs font-semibold"
              >
                <SpotifyIcon icon={Check} size="xs" />
                <span>
                  {isZh
                    ? "已为当前设备同步 24-bit 无损与 EQ 预设"
                    : "Synced 24-bit lossless & EQ presets to this device"}
                </span>
              </div>
            ) : null}
          </div>

          {/* Membership Status Pill Card */}
          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
            }}
            className="min-w-0 space-y-2.5 rounded-[12px] border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                <SpotifyIcon icon={Sparkles} size="xs" className="text-[var(--spt-green-text)]" />
                <span>{isZh ? "Premium HiFi 方案" : "Premium HiFi Plan"}</span>
              </span>
              <span
                style={{
                  backgroundColor: "var(--spt-green)",
                  color: "var(--spt-on-green)",
                }}
                className="rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase"
              >
                {isZh ? "生效中" : "Active"}
              </span>
            </div>
            <p style={{ color: "var(--spt-ink-muted)" }} className="text-xs leading-relaxed">
              {isZh
                ? "支持离线无损缓存、实时共听 Jam 房间与 5 台设备无缝接力播放。"
                : "Includes offline lossless downloads, live Jam sessions, and seamless 5-device handoff."}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
