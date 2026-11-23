import * as React from "react";
import {
  ArrowRight,
  Check,
  Download,
  Globe,
  Hash,
  Headphones,
  MessageSquare,
  Mic,
  Radio,
  Shield,
  Signal,
  Sparkles,
  Users,
  Volume2,
} from "lucide-react";
import {
  DiscordAvatar,
  DiscordButton,
  DiscordIcon,
  DiscordPulseMark,
  DiscordReactionChip,
  DiscordRolePill,
  DiscordSegmentedControl,
  type DiscordLocale,
} from "../primitives";

type PreviewTab = "chat" | "voice" | "stage";

const COPY = {
  zh: {
    brand: "WaveChat",
    nav: ["下载", "社区发现", "开发者", "安全中心", "博客"],
    navOpen: "打开网页版",
    eyebrow: "社区与语音优先 · 低至 22ms 空间音频",
    headline: "为同好与创造者打造的实时语音与群聊空间",
    subhead:
      "自由穿梭文字频道、随时连麦的语音大厅与清晰身份组生态——让协作、开黑与灵感讨论自然发生。",
    ctaDownload: "下载桌面端",
    ctaBrowser: "在浏览器中打开",
    previewLabel: "实时社区预览 · PixelForge HQ",
    featuresEyebrow: "多栏社区秩序 · 语音优先体验",
    featuresTitle: "把高频聊天、连麦协作与社区治理融为一体",
    features: [
      {
        badge: "22ms WebRTC",
        title: "无感切入的常驻语音频道",
        body: "点击频道即刻加入语音房，说话时头像自动亮起绿色发言光环，底部语音连接坞一键静音或共享屏幕。",
      },
      {
        badge: "Role Permissions",
        title: "彩色身份组与分层频道权限",
        body: "用清晰可辨的管理员、维护者与版主身份徽章一眼识别核心成员，支持公告只读、论坛发帖与私密语音室。",
      },
      {
        badge: "Dense Stream",
        title: "高密度实时消息流与表情互动",
        body: "悬停即可快速回应、回复或置顶，无需跳窗打断阅读节奏，并支持 Dark / Ash / Onyx 与亮色多主题切换。",
      },
    ],
  },
  en: {
    brand: "WaveChat",
    nav: ["Download", "Discover", "Developers", "Safety", "Blog"],
    navOpen: "Open Web App",
    eyebrow: "COMMUNITY & VOICE FIRST · 22MS SPATIAL AUDIO",
    headline: "Group chat built for live voice and craft communities.",
    subhead:
      "Move seamlessly across text channels, drop-in voice lounges, and role-based servers engineered for hours-long hanging out.",
    ctaDownload: "Download Desktop",
    ctaBrowser: "Open in Browser",
    previewLabel: "Live Server Preview · PixelForge HQ",
    featuresEyebrow: "MULTI-COLUMN FLOW · VOICE-FIRST ARCHITECTURE",
    featuresTitle: "High-density chat, drop-in audio, and role governance in one home",
    features: [
      {
        badge: "22ms WebRTC",
        title: "Drop-In Voice Channels Without Scheduling",
        body: "Click into any voice room instantly. Active speakers glow with a live green speaking ring while the bottom Voice Dock keeps Mute and Screen Share one tap away.",
      },
      {
        badge: "Role Permissions",
        title: "Colored Role Pills & Channel Governance",
        body: "Spot Admin, Maintainer, and Mod contributors at a glance across high-velocity chat streams, read-only release announcements, and gated lounges.",
      },
      {
        badge: "Dense Stream",
        title: "Zero-Clutter Chat Stream & Live Reactions",
        body: "Toggle emoji reaction counters, thread replies, and hover quick-actions across Light, Ash, Dark, and OLED Onyx themes.",
      },
    ],
  },
};

export default function DiscordLanding({ locale = "zh" }: { locale?: DiscordLocale }) {
  const isZh = locale === "zh";
  const t = COPY[locale];

  const [previewTab, setPreviewTab] = React.useState<PreviewTab>("chat");
  const [downloaded, setDownloaded] = React.useState(false);
  const [joinedVoice, setJoinedVoice] = React.useState(true);
  const [heroReactCount, setHeroReactCount] = React.useState(28);
  const [heroReacted, setHeroReacted] = React.useState(true);

  return (
    <div
      style={{
        backgroundColor: "var(--dsc-bg-chat)",
        color: "var(--dsc-ink)",
      }}
      className="dsc-root-type min-h-full overflow-x-clip"
    >
      {/* Authentic Discord Indigo-Blurple Aurora Hero */}
      <section className="dsc-hero-aurora text-[var(--dsc-hero-ink)]">
        <header className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 text-sm font-extrabold tracking-tight text-[var(--dsc-hero-ink)]">
            <DiscordPulseMark className="h-6 w-6" />
            <span>{t.brand}</span>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            {t.nav.map((item) => (
              <span
                key={item}
                className="cursor-pointer text-[13.5px] font-semibold text-[var(--dsc-hero-ink-muted)] transition-opacity hover:opacity-100"
              >
                {item}
              </span>
            ))}
          </nav>

          <DiscordButton
            variant="white"
            size="xs"
            onClick={() => setPreviewTab("voice")}
          >
            <DiscordIcon icon={Globe} size="xs" />
            <span>{t.navOpen}</span>
          </DiscordButton>
        </header>

        <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div className="min-w-0 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--dsc-hero-pill-bg)] px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[var(--dsc-hero-ink)]">
              <DiscordIcon icon={Sparkles} size="xs" />
              <span>{t.eyebrow}</span>
            </span>

            <h1 className="dsc-display-type text-3xl font-extrabold leading-[1.08] text-[var(--dsc-hero-ink)] sm:text-5xl">
              {t.headline}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[var(--dsc-hero-ink-muted)] sm:text-base">
              {t.subhead}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <DiscordButton
                variant="white"
                size="md"
                onClick={() => setDownloaded((d) => !d)}
              >
                <DiscordIcon icon={downloaded ? Check : Download} size="sm" />
                <span>
                  {downloaded
                    ? isZh
                      ? "客户端已就绪"
                      : "Installer Ready"
                    : t.ctaDownload}
                </span>
              </DiscordButton>
              <DiscordButton
                variant="blurple"
                size="md"
                style={{ border: "1px solid var(--dsc-hero-btn-border)" }}
                onClick={() => setPreviewTab((cur) => (cur === "chat" ? "voice" : "chat"))}
              >
                <span>{t.ctaBrowser}</span>
                <DiscordIcon icon={ArrowRight} size="xs" />
              </DiscordButton>
            </div>
          </div>

          {/* Embedded Live 4-Tier Community Mini-Preview */}
          <div
            style={{
              backgroundColor: "var(--dsc-bg-sidebar)",
              color: "var(--dsc-ink)",
              borderColor: "var(--dsc-hero-border)",
              boxShadow: "0 24px 60px rgba(8, 10, 28, 0.45)",
            }}
            className="min-w-0 overflow-hidden rounded-[14px] border"
          >
            <div
              style={{
                backgroundColor: "var(--dsc-bg-rail)",
                borderColor: "var(--dsc-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5 text-xs font-bold text-[var(--dsc-ink)]">
                <DiscordPulseMark className="h-4 w-4 text-[var(--dsc-blurple)]" />
                <span className="truncate">{t.previewLabel}</span>
              </span>
              <DiscordSegmentedControl
                value={previewTab}
                onChange={setPreviewTab}
                options={[
                  { value: "chat", label: isZh ? "聊天" : "Chat" },
                  { value: "voice", label: isZh ? "语音" : "Voice" },
                  { value: "stage", label: isZh ? "舞台" : "Stage" },
                ]}
              />
            </div>

            <div
              style={{ backgroundColor: "var(--dsc-bg-chat)" }}
              className="space-y-3.5 p-4"
            >
              {previewTab === "chat" ? (
                <>
                  <div className="flex items-start gap-3">
                    <DiscordAvatar initials="YN" accent="#5865f2" presence="online" size="md" />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-[var(--dsc-ink)]">Yuki_Core</span>
                        <DiscordRolePill role="admin" locale={locale} />
                        <span
                          style={{ fontFamily: "var(--dsc-font-mono)" }}
                          className="text-[10.5px] text-[var(--dsc-ink-muted)]"
                        >
                          10:42
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--dsc-ink-secondary)]">
                        {isZh
                          ? "v4.2 语音低延迟引擎已上线，欢迎点击上方「语音」标签试听实时发言绿环！"
                          : "v4.2 low-latency voice engine just shipped — tap Voice above to try the live speaking ring!"}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <DiscordReactionChip
                          emoji="🔥"
                          count={heroReactCount}
                          reacted={heroReacted}
                          onToggle={() => {
                            setHeroReacted((r) => !r);
                            setHeroReactCount((c) => (heroReacted ? c - 1 : c + 1));
                          }}
                        />
                        <span
                          style={{
                            backgroundColor: "var(--dsc-bg-sidebar)",
                            borderColor: "var(--dsc-border)",
                          }}
                          className="inline-flex h-7 items-center gap-1.5 rounded-[7px] border px-2 text-xs text-[var(--dsc-ink-muted)]"
                        >
                          <DiscordIcon icon={Hash} size="xs" />
                          <span>design-system</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </>
              ) : previewTab === "voice" ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--dsc-ink)]">
                      <DiscordIcon icon={Volume2} size="sm" className="text-[var(--dsc-green-text)]" />
                      <span>{isZh ? "设计评审语音房" : "Design Critique Lounge"}</span>
                    </span>
                    <span
                      style={{ fontFamily: "var(--dsc-font-mono)" }}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--dsc-green-text)]"
                    >
                      <DiscordIcon icon={Signal} size="xs" />
                      <span>22ms</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { init: "KL", name: "Kael", color: "var(--dsc-blurple)", speak: joinedVoice },
                      { init: "AR", name: "Aria", color: "var(--dsc-green-btn)", speak: true },
                      { init: "MS", name: "Milo", color: "var(--dsc-red)", speak: false },
                    ].map((user) => (
                      <div
                        key={user.init}
                        style={{
                          backgroundColor: "var(--dsc-bg-sidebar)",
                          borderColor: user.speak ? "var(--dsc-green-ring)" : "var(--dsc-border)",
                        }}
                        className="flex min-w-0 flex-col items-center gap-2 rounded-[10px] border p-3"
                      >
                        <DiscordAvatar
                          initials={user.init}
                          accent={user.color}
                          speaking={user.speak}
                          size="md"
                        />
                        <span className="truncate text-[11.5px] font-semibold text-[var(--dsc-ink)]">
                          {user.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end">
                    <DiscordButton
                      variant={joinedVoice ? "danger" : "positive"}
                      size="xs"
                      onClick={() => setJoinedVoice((v) => !v)}
                    >
                      <DiscordIcon icon={joinedVoice ? Headphones : Mic} size="xs" />
                      <span>
                        {joinedVoice
                          ? isZh
                            ? "离开语音房"
                            : "Leave Voice"
                          : isZh
                            ? "立即连麦"
                            : "Join Voice"}
                      </span>
                    </DiscordButton>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--dsc-ink)]">
                      <DiscordIcon icon={Radio} size="sm" className="text-[var(--dsc-red-text)]" />
                      <span>{isZh ? "每周社区 Townhall 直播" : "Weekly Community Townhall"}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--dsc-ink-muted)]">
                      <DiscordIcon icon={Users} size="xs" />
                      <span>148</span>
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--dsc-ink-secondary)]">
                    {isZh
                      ? "3 位核心维护者正在舞台分享架构演进，听众可随时举手申请上麦提问。"
                      : "3 maintainers are live on stage covering architecture updates. Raise a hand anytime to join the mic."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights on Authentic Slate Surface */}
      <main className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
        <div className="space-y-1.5">
          <span
            style={{ fontFamily: "var(--dsc-font-mono)", color: "var(--dsc-blurple-text)" }}
            className="text-[11px] font-bold uppercase tracking-wider"
          >
            {t.featuresEyebrow}
          </span>
          <h2 className="dsc-display-type text-2xl font-extrabold sm:text-3xl">
            {t.featuresTitle}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {t.features.map((feat, idx) => {
            const IconComp = idx === 0 ? Volume2 : idx === 1 ? Shield : MessageSquare;
            return (
              <article
                key={feat.title}
                style={{
                  backgroundColor: "var(--dsc-bg-sidebar)",
                  borderColor: "var(--dsc-border)",
                }}
                className="flex min-w-0 flex-col justify-between gap-4 rounded-[14px] border p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{
                        backgroundColor: "var(--dsc-blurple-soft)",
                        color: "var(--dsc-blurple-text)",
                      }}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[10px]"
                    >
                      <DiscordIcon icon={IconComp} size="md" />
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--dsc-font-mono)",
                        backgroundColor: "var(--dsc-bg-composer)",
                      }}
                      className="rounded-[6px] px-2 py-0.5 text-[11px] font-semibold text-[var(--dsc-ink-secondary)]"
                    >
                      {feat.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[var(--dsc-ink)]">{feat.title}</h3>
                  <p className="text-xs leading-relaxed text-[var(--dsc-ink-secondary)]">
                    {feat.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
