import { Cloud, Gamepad2, Headphones, Play, Sparkles, Trophy, Wifi, Zap } from "lucide-react";
import * as React from "react";
import {
  EmeraldNexusMark,
  XbxAlert,
  XbxBadge,
  XbxButton,
  XbxGamerscorePill,
  XbxIcon,
  XbxPanel,
  XbxPromptBar,
  XbxStatTile,
} from "../primitives";

interface DashboardGame {
  id: string;
  title: string;
  genre: { zh: string; en: string };
  passIncluded: boolean;
  quickResume: boolean;
  cloudReady: boolean;
  resumeTime: string;
  displayMode: string;
  gamerscoreEarned: number;
  gamerscoreTotal: number;
  lastCheckpoint: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const DASHBOARD_TILES: DashboardGame[] = [
  {
    id: "starfall",
    title: "Starfall Horizon 6",
    genre: { zh: "开放星域动作射击", en: "Open-World Sci-Fi Action" },
    passIncluded: true,
    quickResume: true,
    cloudReady: true,
    resumeTime: "4.1s",
    displayMode: "X|S · 4K 120Hz VRR",
    gamerscoreEarned: 840,
    gamerscoreTotal: 1000,
    lastCheckpoint: { zh: "轨道电梯 07 号平台 · 已挂起", en: "Orbital Lift Deck 07 · Suspended" },
    summary: {
      zh: "已保存 Quick Resume 内存镜像，按下 [A] 即可在 4 秒内直接回到战斗瞬间，无需重看启动画面。",
      en: "Quick Resume snapshot persisted in NVMe; press [A] to jump back into combat in 4 seconds with zero splash screens.",
    },
  },
  {
    id: "apex-tarmac",
    title: "Apex Tarmac Motorsport",
    genre: { zh: "次世代拟真赛道竞速", en: "Next-Gen Track Sim Racer" },
    passIncluded: true,
    quickResume: true,
    cloudReady: false,
    resumeTime: "4.8s",
    displayMode: "X|S · 60fps Ray Tracing",
    gamerscoreEarned: 620,
    gamerscoreTotal: 1000,
    lastCheckpoint: {
      zh: "铃鹿雨战第 6 圈维修区 · 已挂起",
      en: "Wet Endurance Lap 6 Pit · Suspended",
    },
    summary: {
      zh: "支持脉冲扳机 ABS 反馈与实时光追赛道反射，云存档与车手调校方案已在主机与 PC 间同步。",
      en: "Impulse-trigger ABS feedback and real-time ray-traced track reflections synced across console and PC.",
    },
  },
  {
    id: "cinderborn",
    title: "Cinderborn Chronicles",
    genre: { zh: "合作奇幻角色扮演", en: "Co-op Fantasy Action-RPG" },
    passIncluded: true,
    quickResume: true,
    cloudReady: true,
    resumeTime: "3.9s",
    displayMode: "X|S · 60fps HDR10",
    gamerscoreEarned: 410,
    gamerscoreTotal: 1000,
    lastCheckpoint: { zh: "灰烬堡垒营火 · 已挂起", en: "Ash Citadel Bonfire · Suspended" },
    summary: {
      zh: "Emerald Pass 首发入库作品，支持 4 人跨平台语音联机与即时云端试玩。",
      en: "Day One Emerald Pass release with 4-player cross-platform party co-op and instant Cloud Play.",
    },
  },
  {
    id: "solstice",
    title: "Solstice Odyssey",
    genre: { zh: "叙事解谜冒险", en: "Atmospheric Narrative Adventure" },
    passIncluded: true,
    quickResume: false,
    cloudReady: true,
    resumeTime: "Cloud",
    displayMode: "Cloud · 1080p60",
    gamerscoreEarned: 190,
    gamerscoreTotal: 1000,
    lastCheckpoint: { zh: "第 3 章 · 潮汐天文台", en: "Chapter 3 · Tidal Observatory" },
    summary: {
      zh: "无需占用本地硬盘，一键启动低延迟云端主机串流，完整继承手柄震动与云存档。",
      en: "Zero local storage required—stream instantly from low-latency cloud blades with full controller haptics.",
    },
  },
];

export default function XboxFluentLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [focusedId, setFocusedId] = React.useState<string>(DASHBOARD_TILES[0].id);
  const [launching, setLaunching] = React.useState(false);
  const [resumeBanner, setResumeBanner] = React.useState<string | null>(null);

  const activeGame = DASHBOARD_TILES.find((g) => g.id === focusedId) ?? DASHBOARD_TILES[0];
  const quickSlots = DASHBOARD_TILES.filter((g) => g.quickResume);

  const cycleTile = (delta: number) => {
    const idx = DASHBOARD_TILES.findIndex((g) => g.id === activeGame.id);
    const next = DASHBOARD_TILES[(idx + delta + DASHBOARD_TILES.length) % DASHBOARD_TILES.length];
    setFocusedId(next.id);
    setResumeBanner(null);
  };

  const launchActive = (viaCloud = false) => {
    setLaunching(true);
    setResumeBanner(null);
    window.setTimeout(() => {
      setLaunching(false);
      setResumeBanner(
        viaCloud
          ? isZh
            ? `正在通过云端主机启动 ${activeGame.title}（18ms 低延迟节点）`
            : `Streaming ${activeGame.title} via Cloud Blade (18ms regional node)`
          : isZh
            ? `已恢复 ${activeGame.title}（${activeGame.quickResume ? `Quick Resume ${activeGame.resumeTime}` : activeGame.displayMode}）`
            : `Resumed ${activeGame.title} (${activeGame.quickResume ? `Quick Resume ${activeGame.resumeTime}` : activeGame.displayMode})`
      );
    }, 520);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--xbx-bg)",
        backgroundImage: "var(--xbx-hero-glow)",
        color: "var(--xbx-ink)",
        fontFamily: "var(--xbx-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Living-Room Profile & Console Status Strip */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <EmeraldNexusMark className="h-9 w-9" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ fontFamily: "var(--xbx-font-display)" }}
                  className="text-[16px] font-extrabold"
                >
                  EmeraldVanguard
                </span>
                <XbxBadge tone="pass">PASS ULTIMATE</XbxBadge>
              </div>
              <div
                style={{
                  color: "var(--xbx-ink-muted)",
                  fontFamily: "var(--xbx-font-mono)",
                }}
                className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px]"
              >
                <span style={{ color: "var(--xbx-primary-ink)" }}>
                  ● {isZh ? "在线" : "Online"}
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <XbxIcon icon={Headphones} size="xs" />
                  <span>{isZh ? "3 人派对中" : "3 in Party"}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <XbxGamerscorePill score={48720} delta="+100 G" />
            <XbxButton variant="default" size="sm" onClick={() => cycleTile(-1)}>
              {isZh ? "← 上一款" : "← Prev"}
            </XbxButton>
            <XbxButton variant="default" size="sm" onClick={() => cycleTile(1)}>
              {isZh ? "下一款 →" : "Next →"}
            </XbxButton>
          </div>
        </header>

        {/* Active Hero Game Banner */}
        <XbxPanel
          className="space-y-4"
          headerRight={
            <div className="flex flex-wrap items-center gap-1.5">
              {activeGame.passIncluded ? <XbxBadge tone="pass">PASS</XbxBadge> : null}
              {activeGame.quickResume ? <XbxBadge tone="quick">QUICK RESUME</XbxBadge> : null}
              {activeGame.cloudReady ? <XbxBadge tone="cloud">CLOUD</XbxBadge> : null}
            </div>
          }
          title={activeGame.title}
          subtitle={`${isZh ? activeGame.genre.zh : activeGame.genre.en} · ${activeGame.displayMode}`}
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 space-y-3 lg:col-span-8">
              <p
                style={{ color: "var(--xbx-ink-secondary)" }}
                className="text-[13.5px] leading-[1.6]"
              >
                {isZh ? activeGame.summary.zh : activeGame.summary.en}
              </p>
              <div
                style={{
                  backgroundColor: "var(--xbx-surface-elevated)",
                  borderColor: "var(--xbx-border)",
                  borderRadius: "var(--xbx-radius-sm)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-[12px]"
              >
                <span style={{ color: "var(--xbx-ink-secondary)" }}>
                  {isZh ? activeGame.lastCheckpoint.zh : activeGame.lastCheckpoint.en}
                </span>
                <span
                  style={{
                    color: "var(--xbx-gold-ink)",
                    fontFamily: "var(--xbx-font-mono)",
                  }}
                  className="xbx-tabular inline-flex items-center gap-1 font-bold"
                >
                  <XbxIcon icon={Trophy} size="xs" />
                  <span>
                    {activeGame.gamerscoreEarned} / {activeGame.gamerscoreTotal} G
                  </span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <XbxButton
                  variant="primary"
                  size="lg"
                  loading={launching}
                  leftIcon={<XbxIcon icon={activeGame.quickResume ? Zap : Play} size="sm" />}
                  onClick={() => launchActive(false)}
                >
                  {activeGame.quickResume
                    ? isZh
                      ? `快速恢复 (${activeGame.resumeTime})`
                      : `Quick Resume (${activeGame.resumeTime})`
                    : isZh
                      ? "立即启动"
                      : "Launch Title"}
                </XbxButton>
                {activeGame.cloudReady ? (
                  <XbxButton
                    variant="cloud"
                    size="lg"
                    leftIcon={<XbxIcon icon={Cloud} size="sm" />}
                    onClick={() => launchActive(true)}
                  >
                    {isZh ? "云端直玩" : "Cloud Play"}
                  </XbxButton>
                ) : null}
                <XbxButton
                  variant="default"
                  size="lg"
                  leftIcon={<XbxIcon icon={Sparkles} size="sm" />}
                >
                  {isZh ? "游戏卡详情" : "Game Card"}
                </XbxButton>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-cols-1">
              <XbxStatTile
                label={isZh ? "恢复耗时" : "RESUME LATENCY"}
                value={activeGame.resumeTime}
                sublabel={activeGame.quickResume ? "NVMe Snapshot" : "Cloud Stream"}
                accent="emerald"
              />
              <XbxStatTile
                label={isZh ? "成就完成度" : "GAMERSCORE"}
                value={`${Math.round((activeGame.gamerscoreEarned / activeGame.gamerscoreTotal) * 100)}%`}
                sublabel={`${activeGame.gamerscoreEarned} G`}
                accent="gold"
              />
            </div>
          </div>

          {resumeBanner ? (
            <XbxAlert
              tone="emerald"
              title={isZh ? "主机启动指令已确认" : "Console Launch Confirmed"}
            >
              {resumeBanner}
            </XbxAlert>
          ) : null}
        </XbxPanel>

        {/* Horizontal Focusable Recent Game Tiles Row */}
        <section className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 style={{ fontFamily: "var(--xbx-font-display)" }} className="text-[15px] font-bold">
              {isZh ? "最近游玩与焦点磁贴架" : "Recently Played Focus Shelf"}
            </h2>
            <span
              style={{
                color: "var(--xbx-ink-muted)",
                fontFamily: "var(--xbx-font-mono)",
              }}
              className="text-[11px]"
            >
              {isZh
                ? `Quick Resume 挂起槽位：${quickSlots.length} / 4`
                : `Quick Resume Slots: ${quickSlots.length} / 4`}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {DASHBOARD_TILES.map((tile) => {
              const focused = tile.id === activeGame.id;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => {
                    setFocusedId(tile.id);
                    setResumeBanner(null);
                  }}
                  style={{
                    backgroundColor: focused ? "var(--xbx-surface-elevated)" : "var(--xbx-surface)",
                    borderColor: focused ? "var(--xbx-border-focus)" : "var(--xbx-border)",
                    borderRadius: "var(--xbx-radius-md)",
                  }}
                  className={`xbx-motion xbx-focus flex min-w-0 cursor-pointer flex-col justify-between space-y-3 border p-3.5 text-left ${
                    focused ? "xbx-tile-active" : ""
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-1.5">
                      <XbxBadge tone={tile.quickResume ? "quick" : "cloud"}>
                        {tile.quickResume ? `QR · ${tile.resumeTime}` : "CLOUD"}
                      </XbxBadge>
                      {tile.passIncluded ? <XbxBadge tone="pass">PASS</XbxBadge> : null}
                    </div>
                    <div
                      style={{
                        color: "var(--xbx-ink)",
                        fontFamily: "var(--xbx-font-display)",
                      }}
                      className="truncate text-[14.5px] font-bold"
                    >
                      {tile.title}
                    </div>
                    <div
                      style={{ color: "var(--xbx-ink-muted)" }}
                      className="truncate text-[11.5px]"
                    >
                      {isZh ? tile.genre.zh : tile.genre.en}
                    </div>
                  </div>

                  <div
                    style={{
                      borderTopColor: "var(--xbx-divider)",
                      color: "var(--xbx-gold-ink)",
                      fontFamily: "var(--xbx-font-mono)",
                    }}
                    className="xbx-tabular flex items-center justify-between border-t pt-2 text-[11px] font-semibold"
                  >
                    <span>{tile.gamerscoreEarned} G</span>
                    <span
                      style={{ color: focused ? "var(--xbx-primary-ink)" : "var(--xbx-ink-muted)" }}
                    >
                      {focused ? (isZh ? "当前聚焦" : "FOCUSED") : tile.displayMode.split("·")[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Persistent Controller Prompt Bar */}
        <XbxPromptBar
          prompts={[
            {
              button: "A",
              label: isZh ? "快速恢复 / 启动" : "Resume / Launch",
              onClick: () => launchActive(false),
            },
            { button: "X", label: isZh ? "打开 Guide 指南" : "Open Guide" },
            { button: "Y", label: isZh ? "搜索通行证库" : "Search Pass" },
            { button: "LB", label: isZh ? "上一磁贴" : "Prev Tile", onClick: () => cycleTile(-1) },
            { button: "RB", label: isZh ? "下一磁贴" : "Next Tile", onClick: () => cycleTile(1) },
          ]}
          rightMeta={
            <>
              <XbxIcon icon={Gamepad2} size="xs" />
              <span>120Hz VRR</span>
              <XbxIcon icon={Wifi} size="xs" />
              <span>412 Mbps</span>
            </>
          }
        />
      </div>
    </div>
  );
}
