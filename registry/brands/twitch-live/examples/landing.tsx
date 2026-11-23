import { Flame, Heart, Radio, Sparkles, Star, Tv, Users } from "lucide-react";
import * as React from "react";
import {
  TwcAlert,
  TwcButton,
  TwcIcon,
  TwcLiveBadge,
  TwcPanel,
  TwcRoleBadge,
  TwcTabs,
  TwcTag,
  TwcTopBar,
} from "../primitives";

type DirectoryCategory = "all" | "esports" | "speedrun" | "creative";

interface LiveChannel {
  id: string;
  handle: string;
  title: { zh: string; en: string };
  category: Exclude<DirectoryCategory, "all">;
  game: string;
  viewers: string;
  uptime: string;
  latency: string;
  tags: string[];
  hypeLevel: number;
}

const CHANNELS: LiveChannel[] = [
  {
    id: "kiranova",
    handle: "KiraNova",
    title: {
      zh: "【总决赛】星穹竞速无伤速通冲击 38 分世界纪录！",
      en: "[FINALS] Starfall Drift Hitless Any% Sub-38m WR Push!",
    },
    category: "speedrun",
    game: "Valkyrie Drift EX",
    viewers: "18.4K",
    uptime: "03:42:18",
    latency: "1.4s",
    tags: ["Speedrun", "NoHit", "DropsOn"],
    hypeLevel: 4,
  },
  {
    id: "pulsearena",
    handle: "PulseArena_CN",
    title: {
      zh: "亚太战术联赛春季季后赛 BO5 · 主舞台双解说",
      en: "APAC Tactical League Spring Playoffs BO5 · Main Stage",
    },
    category: "esports",
    game: "Vanguard Protocol",
    viewers: "42.9K",
    uptime: "05:11:04",
    latency: "1.8s",
    tags: ["Esports", "BO5", "1080p60"],
    hypeLevel: 5,
  },
  {
    id: "hexforge",
    handle: "HexForgeLive",
    title: {
      zh: "从零手写 WebGPU 粒子着色器与实时音频驱动舞台",
      en: "Building a WebGPU Audio-Reactive Shader Stage From Scratch",
    },
    category: "creative",
    game: "Live Coding & Art",
    viewers: "4.6K",
    uptime: "02:15:40",
    latency: "1.2s",
    tags: ["WebGPU", "LiveCode", "QA"],
    hypeLevel: 2,
  },
  {
    id: "minaspeed",
    handle: "MinaSpeedruns",
    title: {
      zh: "空洞堡垒全收集 100% 路由演练 · 欢迎弹幕提问",
      en: "Hollow Bastion IX 100% Route Lab · Ask Anything in Chat",
    },
    category: "speedrun",
    game: "Hollow Bastion IX",
    viewers: "7.2K",
    uptime: "01:54:12",
    latency: "1.3s",
    tags: ["100%", "English/中文", "Chill"],
    hypeLevel: 3,
  },
];

export default function TwitchLiveLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [cat, setCat] = React.useState<DirectoryCategory>("all");
  const [featuredId, setFeaturedId] = React.useState<string>(CHANNELS[0].id);
  const [followedIds, setFollowedIds] = React.useState<string[]>(["kiranova"]);
  const [subbedIds, setSubbedIds] = React.useState<string[]>([]);

  const visible = cat === "all" ? CHANNELS : CHANNELS.filter((ch) => ch.category === cat);
  const featured = visible.find((ch) => ch.id === featuredId) ?? visible[0];
  const isFollowed = followedIds.includes(featured.id);
  const isSubbed = subbedIds.includes(featured.id);

  const toggleFollow = () => {
    setFollowedIds((prev) =>
      prev.includes(featured.id) ? prev.filter((id) => id !== featured.id) : [...prev, featured.id]
    );
  };

  const toggleSub = () => {
    setSubbedIds((prev) =>
      prev.includes(featured.id) ? prev.filter((id) => id !== featured.id) : [...prev, featured.id]
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--twc-bg)",
        backgroundImage: "var(--twc-stage-glow)",
        color: "var(--twc-ink)",
        fontFamily: "var(--twc-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-4">
        <TwcTopBar locale={locale} />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TwcTabs
            value={cat}
            onChange={(next) => {
              setCat(next);
            }}
            items={[
              { id: "all", label: isZh ? "全部正在直播" : "All Live", count: CHANNELS.length },
              { id: "esports", label: isZh ? "电竞赛事" : "Esports", count: 1 },
              { id: "speedrun", label: isZh ? "速通挑战" : "Speedrun", count: 2 },
              { id: "creative", label: isZh ? "开发与创意" : "Creative", count: 1 },
            ]}
          />
          <TwcTag tone="primary">
            {isZh ? `已关注 ${followedIds.length} 个频道` : `${followedIds.length} Followed`}
          </TwcTag>
        </div>

        {/* Featured Theatre Stage Banner */}
        <TwcPanel accentTop offsetAccent bodyClassName="p-4 sm:p-5">
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Simulated Broadcast Monitor Frame */}
            <div className="min-w-0 lg:col-span-7">
              <div
                style={{
                  backgroundColor: "var(--twc-surface-inset)",
                  borderColor: "var(--twc-border-strong)",
                  borderRadius: "var(--twc-radius-md)",
                }}
                className="flex min-h-[210px] flex-col justify-between border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <TwcLiveBadge viewers={featured.viewers} />
                  <div className="flex flex-wrap items-center gap-1.5">
                    <TwcTag tone="hype">{featured.latency}</TwcTag>
                    <TwcTag tone="neutral">{featured.uptime}</TwcTag>
                  </div>
                </div>

                <div className="my-4 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <TwcRoleBadge role="broadcaster" />
                    <span
                      style={{
                        color: "var(--twc-primary-ink)",
                        fontFamily: "var(--twc-font-mono)",
                      }}
                      className="text-[12px] font-bold"
                    >
                      {featured.handle}
                    </span>
                    <span style={{ color: "var(--twc-ink-muted)" }} className="text-[12px]">
                      · {featured.game}
                    </span>
                  </div>
                  <h1
                    style={{ fontFamily: "var(--twc-font-display)", color: "var(--twc-ink)" }}
                    className="text-[22px] leading-[1.18] font-extrabold tracking-[-0.02em] sm:text-[26px]"
                  >
                    {featured.title[locale]}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {featured.tags.map((t) => (
                      <TwcTag key={t} tone="neutral">
                        {t}
                      </TwcTag>
                    ))}
                  </div>
                  <span
                    style={{ color: "var(--twc-mod-ink)", fontFamily: "var(--twc-font-mono)" }}
                    className="twc-tabular inline-flex items-center gap-1 text-[11px] font-semibold"
                  >
                    <TwcIcon icon={Radio} size="xs" />
                    <span>1080p60 · 6000 kbps</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Channel Actions & Hype Train Status */}
            <div className="flex min-w-0 flex-col justify-between space-y-4 lg:col-span-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
                    className="text-[11px] font-semibold tracking-[0.06em] uppercase"
                  >
                    {isZh ? "频道互动与订阅" : "Channel Engagement"}
                  </span>
                  <TwcRoleBadge role="hype" />
                </div>

                <div
                  style={{
                    backgroundColor: "var(--twc-surface-elevated)",
                    borderColor: "var(--twc-border)",
                    borderRadius: "var(--twc-radius-md)",
                  }}
                  className="space-y-2 border p-3"
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <span
                      style={{ color: "var(--twc-ink)" }}
                      className="inline-flex items-center gap-1.5 font-semibold"
                    >
                      <TwcIcon icon={Flame} size="sm" />
                      <span>
                        {isZh
                          ? `狂热列车 Lv.${featured.hypeLevel}`
                          : `Hype Train Lv.${featured.hypeLevel}`}
                      </span>
                    </span>
                    <span
                      style={{
                        color: "var(--twc-primary-ink)",
                        fontFamily: "var(--twc-font-mono)",
                      }}
                      className="twc-tabular font-bold"
                    >
                      84%
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--twc-surface-inset)",
                      borderRadius: "var(--twc-radius-pill)",
                    }}
                    className="h-2 w-full overflow-hidden"
                  >
                    <div
                      style={{
                        width: "84%",
                        backgroundColor: "var(--twc-brand-violet)",
                        transition: "width var(--twc-dur-hype) var(--twc-ease-live)",
                      }}
                      className="h-full"
                    />
                  </div>
                  <p style={{ color: "var(--twc-ink-muted)" }} className="text-[11px]">
                    {isZh
                      ? "再增 6 份订阅即可点亮全频道动态徽章！"
                      : "6 more subs unlock the channel-wide animated badge tier!"}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap gap-2">
                  <TwcButton
                    variant={isFollowed ? "default" : "live"}
                    size="lg"
                    className="flex-1"
                    leftIcon={<TwcIcon icon={Heart} size="sm" />}
                    onClick={toggleFollow}
                  >
                    {isFollowed ? (isZh ? "已关注" : "Following") : isZh ? "关注主播" : "Follow"}
                  </TwcButton>
                  <TwcButton
                    variant="primary"
                    size="lg"
                    className="flex-1"
                    leftIcon={<TwcIcon icon={isSubbed ? Sparkles : Star} size="sm" />}
                    onClick={toggleSub}
                  >
                    {isSubbed
                      ? isZh
                        ? "已订阅 ✓"
                        : "Subscribed ✓"
                      : isZh
                        ? "订阅支持"
                        : "Subscribe"}
                  </TwcButton>
                </div>
                {isSubbed && (
                  <TwcAlert
                    tone="mod"
                    title={isZh ? "欢迎加入订阅阵营！" : "Welcome to the Sub Squad!"}
                  >
                    {isZh
                      ? `你已解锁 ${featured.handle} 无广告观看与专属 SUB 弹幕徽章。`
                      : `Ad-free viewing and exclusive SUB chat badge unlocked for ${featured.handle}.`}
                  </TwcAlert>
                )}
              </div>
            </div>
          </div>
        </TwcPanel>

        {/* Live Channels Directory Shelf */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2
              style={{ fontFamily: "var(--twc-font-display)", color: "var(--twc-ink)" }}
              className="flex items-center gap-2 text-[15px] font-bold"
            >
              <TwcIcon icon={Tv} size="md" />
              <span>
                {isZh ? "正在热播频道（点击切换主舞台）" : "Live Channels (Click to Switch Stage)"}
              </span>
            </h2>
            <span
              style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
              className="twc-tabular inline-flex items-center gap-1 text-[11px]"
            >
              <TwcIcon icon={Users} size="xs" />
              <span>73.1K {isZh ? "在线" : "watching"}</span>
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((ch) => {
              const selected = ch.id === featured.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setFeaturedId(ch.id)}
                  aria-pressed={selected}
                  style={{
                    backgroundColor: selected
                      ? "var(--twc-surface-elevated)"
                      : "var(--twc-surface)",
                    borderColor: selected ? "var(--twc-border-focus)" : "var(--twc-border)",
                    borderRadius: "var(--twc-radius-md)",
                    boxShadow: selected
                      ? "var(--twc-shadow-offset-violet)"
                      : "var(--twc-shadow-card)",
                  }}
                  className="twc-live-motion twc-focus-ring flex min-w-0 cursor-pointer flex-col justify-between border p-3 text-left"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <TwcLiveBadge viewers={ch.viewers} />
                    </div>
                    <div className="min-w-0">
                      <div
                        style={{ color: "var(--twc-ink)" }}
                        className="line-clamp-2 text-[13px] leading-snug font-semibold"
                      >
                        {ch.title[locale]}
                      </div>
                      <div
                        style={{
                          color: "var(--twc-primary-ink)",
                          fontFamily: "var(--twc-font-mono)",
                        }}
                        className="mt-1 truncate text-[11px] font-bold"
                      >
                        {ch.handle}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{ borderColor: "var(--twc-divider)", color: "var(--twc-ink-muted)" }}
                    className="mt-2.5 flex items-center justify-between border-t pt-2 text-[11px]"
                  >
                    <span className="truncate">{ch.game}</span>
                    <span
                      style={{ fontFamily: "var(--twc-font-mono)" }}
                      className="twc-tabular shrink-0"
                    >
                      {ch.latency}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
