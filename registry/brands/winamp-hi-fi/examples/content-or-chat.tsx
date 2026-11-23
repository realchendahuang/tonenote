import {
  Activity,
  AudioLines,
  Disc3,
  MessageSquare,
  Radio,
  Send,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  AmpIcon,
  AmpInput,
  AmpLcdPanel,
  AmpLedBadge,
  AmpRackChassis,
  AmpRackTabs,
  AmpSpectrumBars,
  AmpTransportButton,
  type AmpLocale,
} from "../primitives";

type VizMode = "bars" | "peak" | "vu";

interface ShoutPost {
  id: string;
  handle: string;
  timecode: string;
  badge: string;
  text: { zh: string; en: string } | string;
}

const INITIAL_POSTS: ShoutPost[] = [
  {
    id: "s1",
    handle: "SD-704 · Kazuo",
    timecode: "01:12",
    badge: "FLAC 96K",
    text: {
      zh: "60Hz 推高 +4dB 之后，贝斯拨弦的木箱共鸣瞬间立起来了，完全不糊。",
      en: "Bumping 60Hz by +4dB brings out the upright bass cabinet resonance without muddying the vocal.",
    },
  },
  {
    id: "s2",
    handle: "SD-119 · Lin",
    timecode: "02:34",
    badge: "320 KBPS",
    text: {
      zh: "这段合成器副歌在双声道 VU 表上刚好擦着 -1dB 琥珀区跳动，动态太舒服了！",
      en: "That synth chorus kisses the -1dB amber zone on the dual VU meters — pure analog headroom.",
    },
  },
  {
    id: "s3",
    handle: "SD-508 · Mara",
    timecode: "03:09",
    badge: "DAC OUT",
    text: {
      zh: "深夜开着拉丝钛金暗色机架听电台，梦回 2001 年通宵整理 MP3 歌单的夜晚。",
      en: "Listening on the brushed gunmetal rack at midnight takes me right back to curating MP3 playlists in 2001.",
    },
  },
];

export default function WinampHiFiContentOrChat({ locale = "zh" }: { locale?: AmpLocale }) {
  const isZh = locale === "zh";
  const [vizMode, setVizMode] = React.useState<VizMode>("bars");
  const [playing, setPlaying] = React.useState(true);
  const [stereoWidth, setStereoWidth] = React.useState(118);
  const [tubeWarmth, setTubeWarmth] = React.useState(42);
  const [bassPunch, setBassPunch] = React.useState(64);
  const [posts, setPosts] = React.useState<ShoutPost[]>(INITIAL_POSTS);
  const [draft, setDraft] = React.useState("");
  const [draftError, setDraftError] = React.useState<string | undefined>();

  const analyzerLevels = React.useMemo(() => {
    const base = [58, 76, 88, 70, 92, 82, 64, 78, 90, 68, 56, 74, 86, 66, 52, 62, 72, 60];
    return base.map((v, i) => {
      const lowBoost = i < 5 ? (bassPunch - 50) * 0.45 : 0;
      const midWarm = i >= 5 && i < 12 ? (tubeWarmth - 40) * 0.35 : 0;
      const airBoost = i >= 12 ? (stereoWidth - 100) * 0.3 : 0;
      return Math.max(14, Math.min(99, Math.round(v + lowBoost + midWarm + airBoost)));
    });
  }, [bassPunch, tubeWarmth, stereoWidth]);

  const leftPeak = Math.min(98, Math.round(62 + bassPunch * 0.32 + tubeWarmth * 0.14));
  const rightPeak = Math.min(98, Math.round(58 + stereoWidth * 0.22 + tubeWarmth * 0.18));

  const submitPost = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (cleaned.length < 3) {
      setDraftError(
        isZh
          ? "请至少输入 3 个字符的听感留言。"
          : "Please enter at least 3 characters for the shoutbox."
      );
      return;
    }
    setDraftError(undefined);
    setPosts((prev) => [
      {
        id: `s-${Date.now()}`,
        handle: "SD-079 · You",
        timecode: "02:48",
        badge: "LIVE",
        text: cleaned,
      },
      ...prev,
    ]);
    setDraft("");
  };

  return (
    <div className="amp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-10">
        {/* Top Live Radio Broadcast Header */}
        <AmpRackChassis
          title={
            isZh
              ? "SONICDECK LIVE · 午夜母带分析与听友电台"
              : "SONICDECK LIVE · SPECTRUM & RADIO SHOUTBOX"
          }
          unitCode="FM-079"
          active={playing}
          rightSlot={
            <div className="flex flex-wrap items-center gap-2">
              <AmpLedBadge tone="lcd" pulse={playing}>
                1,284 {isZh ? "在线" : "TUNED IN"}
              </AmpLedBadge>
              <AmpTransportButton
                size="xs"
                variant={playing ? "phosphor" : "metal"}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? "⏸ PAUSE" : "▶ LISTEN"}
              </AmpTransportButton>
            </div>
          }
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <AmpLedBadge tone="phosphor">CH-04 · NIGHT SYNTH &amp; DUB</AmpLedBadge>
              <AmpLedBadge tone="amber">320 KBPS · 44 KHZ · JOINT STEREO</AmpLedBadge>
            </div>
            <AmpRackTabs<VizMode>
              value={vizMode}
              onChange={setVizMode}
              items={[
                { id: "bars", label: isZh ? "频谱柱" : "SPECTRUM" },
                { id: "peak", label: isZh ? "峰值波形" : "OSCILLOSCOPE" },
                { id: "vu", label: isZh ? "双声道 VU" : "DUAL VU" },
              ]}
            />
          </div>

          <AmpLcdPanel className="p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="font-bold text-[var(--amp-lcd-ink)]">
                NOW ON AIR: NORA VANCE —{" "}
                {isZh ? "午夜铬光 (24-Bit 电台母带)" : "MIDNIGHT CHROME (24-BIT RADIO MASTER)"}
              </span>
              <span className="text-[var(--amp-amber)]">LUFS -11.4 · TRUE PEAK -0.6 dB</span>
            </div>

            {vizMode === "bars" ? (
              <AmpSpectrumBars
                levels={analyzerLevels}
                playing={playing}
                segments={12}
                heightClass="h-28"
              />
            ) : vizMode === "peak" ? (
              <div className="relative h-28 w-full overflow-hidden">
                <svg
                  viewBox="0 0 600 110"
                  className="h-full w-full"
                  aria-label="Phosphor oscilloscope"
                >
                  <line
                    x1="0"
                    y1="55"
                    x2="600"
                    y2="55"
                    stroke="rgba(0,230,118,0.22)"
                    strokeDasharray="4 4"
                  />
                  <polyline
                    fill="none"
                    stroke="var(--amp-phosphor)"
                    strokeWidth="2.2"
                    points={analyzerLevels
                      .map((lvl, idx) => {
                        const x = (idx / (analyzerLevels.length - 1)) * 600;
                        const amp = playing ? (lvl - 50) * 0.85 : 2;
                        const y = 55 + (idx % 2 === 0 ? -amp : amp);
                        return `${x.toFixed(1)},${y.toFixed(1)}`;
                      })
                      .join(" ")}
                  />
                  <polyline
                    fill="none"
                    stroke="var(--amp-amber)"
                    strokeWidth="1.2"
                    opacity="0.75"
                    points={analyzerLevels
                      .map((lvl, idx) => {
                        const x = (idx / (analyzerLevels.length - 1)) * 600;
                        const amp = playing ? (lvl - 52) * 0.45 : 1;
                        const y = 55 + (idx % 2 === 0 ? amp : -amp);
                        return `${x.toFixed(1)},${y.toFixed(1)}`;
                      })
                      .join(" ")}
                  />
                </svg>
              </div>
            ) : (
              <div className="flex h-28 flex-col justify-center gap-4">
                {[
                  { ch: "LEFT CH", val: playing ? leftPeak : 8 },
                  { ch: "RIGHT CH", val: playing ? rightPeak : 8 },
                ].map((meter) => (
                  <div key={meter.ch} className="space-y-1.5">
                    <div className="amp-mono flex items-center justify-between text-[10px]">
                      <span className="font-bold text-[var(--amp-lcd-ink)]">{meter.ch}</span>
                      <span className="text-[var(--amp-amber)]">
                        {meter.val > 88
                          ? "+0.2 dB PEAK"
                          : `-${Math.max(1, Math.round((100 - meter.val) * 0.25))} dB`}
                      </span>
                    </div>
                    <div className="flex h-5 gap-[2px]">
                      {Array.from({ length: 24 }).map((_, seg) => {
                        const threshold = ((seg + 1) / 24) * 100;
                        const lit = meter.val >= threshold;
                        const color = !lit
                          ? "rgba(0,230,118,0.1)"
                          : seg >= 21
                            ? "var(--amp-clip)"
                            : seg >= 16
                              ? "var(--amp-amber)"
                              : "var(--amp-phosphor)";
                        return (
                          <div
                            key={seg}
                            style={{ backgroundColor: color }}
                            className="flex-1 rounded-[1px]"
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </AmpLcdPanel>
        </AmpRackChassis>

        {/* Bottom 2-Column Layout: DSP Rack + Liner Notes (Left 5) | Live Listener Shoutbox (Right 7) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <AmpRackChassis
              title={isZh ? "DSP 声场处理器" : "DSP SOUNDSTAGE RACK"}
              unitCode="DSP-3"
              rightSlot={
                <AmpIcon icon={Sliders} size="xs" className="text-[var(--amp-phosphor-text)]" />
              }
            >
              <div className="space-y-4">
                {[
                  {
                    id: "stereo",
                    label: isZh ? "立体声场宽度 (Stereo Width)" : "Stereo Field Width",
                    val: stereoWidth,
                    min: 60,
                    max: 150,
                    unit: "%",
                    set: setStereoWidth,
                  },
                  {
                    id: "tube",
                    label: isZh ? "电子管偶次谐波 (Tube Warmth)" : "Analog Tube Warmth",
                    val: tubeWarmth,
                    min: 0,
                    max: 100,
                    unit: "%",
                    set: setTubeWarmth,
                  },
                  {
                    id: "bass",
                    label: isZh ? "超低频弹性增益 (Bass Punch)" : "Sub-Bass Punch",
                    val: bassPunch,
                    min: 0,
                    max: 100,
                    unit: "%",
                    set: setBassPunch,
                  },
                ].map((ctrl) => (
                  <div key={ctrl.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[var(--amp-ink-secondary)]">
                        {ctrl.label}
                      </span>
                      <span className="amp-mono font-bold text-[var(--amp-phosphor-text)]">
                        {ctrl.val}
                        {ctrl.unit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={ctrl.min}
                      max={ctrl.max}
                      value={ctrl.val}
                      aria-label={ctrl.label}
                      onChange={(e) => ctrl.set(Number(e.target.value))}
                      className="h-1.5 w-full cursor-pointer accent-[var(--amp-phosphor)]"
                    />
                  </div>
                ))}
              </div>
            </AmpRackChassis>

            <AmpRackChassis
              title={isZh ? "唱片母带内页笔记" : "MASTERING LINER NOTES"}
              unitCode="NOTE-1"
              rightSlot={
                <AmpIcon icon={Disc3} size="xs" className="text-[var(--amp-amber-text)]" />
              }
            >
              <p className="text-xs leading-relaxed text-[var(--amp-ink-secondary)]">
                {isZh
                  ? "本张试音辑录制于 1/2 英寸盘式磁带，经定制晶体管前置放大器采样为 96kHz/24-bit 母带。建议搭配封闭式监听耳机并将 EQ 60Hz 与 12K 轻推 +2dB，感受荧光频谱与模拟磁带底噪交织的质感。"
                  : "Tracked onto half-inch reel-to-reel tape and captured through a discrete Class-A transistor preamp at 96kHz/24-bit. Best auditioned on closed-back studio headphones with a gentle +2dB shelf at 60Hz and 12K."}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <AmpLedBadge tone="metal">
                  <AmpIcon icon={AudioLines} size="xs" />
                  <span>DR12 DYNAMIC</span>
                </AmpLedBadge>
                <AmpLedBadge tone="amber">
                  <AmpIcon icon={Sparkles} size="xs" />
                  <span>REEL MASTER</span>
                </AmpLedBadge>
              </div>
            </AmpRackChassis>
          </div>

          {/* Interactive Listener Shoutbox Chat */}
          <AmpRackChassis
            title={isZh ? "实时电台听友留言板" : "LIVE RADIO SHOUTBOX"}
            unitCode="CHAT-09"
            className="lg:col-span-7"
            rightSlot={
              <AmpLedBadge tone="phosphor" pulse>
                <AmpIcon icon={Radio} size="xs" />
                <span>{posts.length} POSTS</span>
              </AmpLedBadge>
            }
          >
            <form
              onSubmit={submitPost}
              className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start"
            >
              <div className="min-w-0 flex-1">
                <AmpInput
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    if (draftError) setDraftError(undefined);
                  }}
                  error={draftError}
                  placeholder={
                    isZh
                      ? "写下此刻的 EQ 调音心得或打招呼..."
                      : "Drop a timestamped EQ tip or shoutout..."
                  }
                  aria-label={isZh ? "发送听友留言" : "Post shoutbox message"}
                />
              </div>
              <AmpTransportButton type="submit" variant="phosphor" className="shrink-0">
                <AmpIcon icon={Send} size="xs" />
                <span>{isZh ? "发射信号" : "TRANSMIT"}</span>
              </AmpTransportButton>
            </form>

            <div className="space-y-2.5">
              {posts.map((post) => (
                <article
                  key={post.id}
                  style={{
                    backgroundColor: "var(--amp-bg-elevated)",
                    borderColor: "var(--amp-border)",
                    boxShadow: "var(--amp-shadow-bevel)",
                  }}
                  className="rounded-[2px] border p-3.5"
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <AmpIcon
                        icon={MessageSquare}
                        size="xs"
                        className="text-[var(--amp-phosphor-text)]"
                      />
                      <span className="amp-mono text-xs font-bold text-[var(--amp-ink)]">
                        {post.handle}
                      </span>
                      <AmpLedBadge tone="lcd">{post.badge}</AmpLedBadge>
                    </div>
                    <span className="amp-mono inline-flex items-center gap-1 text-[10px] text-[var(--amp-amber-text)]">
                      <AmpIcon icon={Activity} size="xs" />
                      <span>@ {post.timecode}</span>
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--amp-ink-secondary)]">
                    {typeof post.text === "string" ? post.text : isZh ? post.text.zh : post.text.en}
                  </p>
                </article>
              ))}
            </div>
          </AmpRackChassis>
        </div>
      </div>
    </div>
  );
}
