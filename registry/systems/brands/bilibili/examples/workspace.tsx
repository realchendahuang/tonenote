import {
  BarChart3,
  Coins,
  FileVideo,
  LayoutDashboard,
  MessageSquareText,
  Play,
  Upload,
  Users,
} from "lucide-react";
import * as React from "react";
import {
  BiliBadge,
  BiliButton,
  BiliCard,
  BiliIcon,
  BiliScreenMark,
  BiliTextField,
  BiliThumbArt,
  type BiliThumbTheme,
} from "../primitives";

interface ManuscriptRow {
  id: string;
  bvid: string;
  title: { zh: string; en: string };
  partition: { zh: string; en: string };
  theme: BiliThumbTheme;
  status: "approved" | "review" | "draft";
  plays: number;
  danmakus: number;
  coins: number;
  date: string;
}

const INITIAL_MANUSCRIPTS: ManuscriptRow[] = [
  {
    id: "ms-1",
    bvid: "BV1xK421B7pQ",
    title: {
      zh: "【硬核拆解】从零手搓一块 RISC-V 掌上示波器，开源原理图全公开！",
      en: "Building a Pocket RISC-V Oscilloscope from Scratch",
    },
    partition: { zh: "科技 · 极客", en: "Tech · DIY" },
    theme: "gpu-lab",
    status: "approved",
    plays: 426180,
    danmakus: 3812,
    coins: 21400,
    date: "2026-11-22",
  },
  {
    id: "ms-2",
    bvid: "BV1kC4y1A5jV",
    title: {
      zh: "给 90 年代老机械键盘换上磁轴与无线三模，打字声听完直接催眠",
      en: "Restoring a 1990s Mechanical Keyboard with Hall-Effect Switches",
    },
    partition: { zh: "科技 · 数码", en: "Tech · Gear" },
    theme: "keyboard-mod",
    status: "approved",
    plays: 152400,
    danmakus: 980,
    coins: 6400,
    date: "2026-11-19",
  },
  {
    id: "ms-3",
    bvid: "BV1vT421D6wM",
    title: {
      zh: "独立游戏开发日志 #09：给像素地牢加动态体积光与物理水波纹",
      en: "Indie Devlog #09: Dynamic Volumetric Light for Pixel Dungeons",
    },
    partition: { zh: "游戏 · 独立", en: "Gaming · Indie" },
    theme: "retro-pixel",
    status: "review",
    plays: 1840,
    danmakus: 64,
    coins: 112,
    date: "2026-11-24",
  },
  {
    id: "ms-4",
    bvid: "DRAFT-104",
    title: {
      zh: "家用 NAS 万兆光纤改造避坑指南（剪辑草稿）",
      en: "10GbE Home NAS Fiber Upgrade Pitfalls (Editing Draft)",
    },
    partition: { zh: "科技 · 装机", en: "Tech · Build" },
    theme: "space-doc",
    status: "draft",
    plays: 0,
    danmakus: 0,
    coins: 0,
    date: "2026-11-24",
  },
];

const UPLOAD_THEMES: Array<{ id: BiliThumbTheme; zh: string; en: string }> = [
  { id: "gpu-lab", zh: "硬核科技", en: "Tech Lab" },
  { id: "anime-sky", zh: "新番拉片", en: "Anime" },
  { id: "retro-pixel", zh: "独立游戏", en: "Indie Game" },
  { id: "synth-music", zh: "音乐现场", en: "Synth Live" },
];

export default function BilibiliCreatorCenter({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<"home" | "upload" | "manage">("home");
  const [statusFilter, setStatusFilter] = React.useState<"all" | "approved" | "review" | "draft">("all");
  const [manuscripts, setManuscripts] = React.useState<ManuscriptRow[]>(INITIAL_MANUSCRIPTS);

  // Submission Composer State
  const [videoTitle, setVideoTitle] = React.useState("");
  const [partition, setPartition] = React.useState<"tech" | "game" | "anime">("tech");
  const [coverTheme, setCoverTheme] = React.useState<BiliThumbTheme>("gpu-lab");
  const [titleError, setTitleError] = React.useState<string | undefined>();
  const [submittedNotice, setSubmittedNotice] = React.useState(false);

  const visibleManuscripts = manuscripts.filter(
    (row) => statusFilter === "all" || row.status === statusFilter
  );

  const handleSubmitDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = videoTitle.trim();
    if (cleaned.length < 4) {
      setTitleError(isZh ? "稿件标题至少需要 4 个字符" : "Video title must be at least 4 characters");
      return;
    }
    setTitleError(undefined);
    const partLabel =
      partition === "tech"
        ? { zh: "科技 · 极客", en: "Tech · DIY" }
        : partition === "game"
          ? { zh: "游戏 · 独立", en: "Gaming · Indie" }
          : { zh: "番剧 · 杂谈", en: "Anime · Essay" };
    const nextRow: ManuscriptRow = {
      id: `ms-${Date.now()}`,
      bvid: `BV1bZ421Q${Math.floor(10 + Math.random() * 89)}K`,
      title: { zh: cleaned, en: cleaned },
      partition: partLabel,
      theme: coverTheme,
      status: "review",
      plays: 0,
      danmakus: 0,
      coins: 0,
      date: "2026-11-24",
    };
    setManuscripts((prev) => [nextRow, ...prev]);
    setVideoTitle("");
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 2400);
  };

  return (
    <div
      className="min-h-full pb-24"
      style={{
        backgroundColor: "var(--bili-bg-canvas)",
        color: "var(--bili-ink)",
        fontFamily: "var(--bili-font-sans)",
      }}
    >
      {/* Creator Center Top Bar */}
      <header
        className="border-b px-4 py-3.5 sm:px-8"
        style={{
          backgroundColor: "var(--bili-bg-card)",
          borderColor: "var(--bili-border)",
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BiliScreenMark className="h-7 w-7" />
            <div>
              <div
                className="text-[16px] font-bold tracking-[-0.015em]"
                style={{ fontFamily: "var(--bili-font-display)" }}
              >
                {isZh ? "Bilibili 创作中心" : "Bilibili Creator Center"}
              </div>
              <div className="text-[11.5px]" style={{ color: "var(--bili-ink-muted)" }}>
                {isZh ? "UP 主：极客工坊老陈 · Lv.6 创作激励已开通" : "Creator: GeekLab Chen · Lv.6 Partner"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <BiliBadge tone="cyan">
              <BiliIcon icon={BarChart3} size="xs" />
              <span>{isZh ? "完播率 64.2%" : "Completion 64.2%"}</span>
            </BiliBadge>
            <BiliButton variant="primary" size="sm" onClick={() => setSection("upload")}>
              <BiliIcon icon={Upload} size="xs" />
              <span>{isZh ? "立即投稿" : "Submit Video"}</span>
            </BiliButton>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-5 px-4 pt-6 sm:px-8 lg:grid-cols-[204px_1fr]">
        {/* Left Navigation Rail */}
        <aside className="space-y-3">
          <BiliCard className="space-y-1 p-2.5">
            {(
              [
                { id: "home", icon: LayoutDashboard, zh: "创作首页", en: "Dashboard" },
                { id: "upload", icon: Upload, zh: "视频投稿", en: "Submit Video" },
                { id: "manage", icon: FileVideo, zh: "稿件管理", en: "Manuscripts" },
              ] as const
            ).map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className="bili-control flex w-full cursor-pointer items-center gap-2.5 px-3 py-2.5 text-[13.5px] font-medium"
                  style={{
                    borderRadius: "var(--bili-radius-sm)",
                    backgroundColor: active ? "var(--bili-cyan-soft)" : "transparent",
                    color: active ? "var(--bili-cyan-ink)" : "var(--bili-ink-secondary)",
                  }}
                >
                  <BiliIcon icon={item.icon} size="sm" />
                  <span>{isZh ? item.zh : item.en}</span>
                </button>
              );
            })}
          </BiliCard>

          <BiliCard className="space-y-2 p-4">
            <div className="text-[12.5px] font-semibold">
              {isZh ? "激励计划进度" : "Creator Milestone"}
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: "var(--bili-bg-pill)" }}>
              <div className="h-full w-4/5 rounded-full" style={{ backgroundColor: "var(--bili-pink)" }} />
            </div>
            <div className="bili-tabular text-[11.5px]" style={{ color: "var(--bili-ink-muted)" }}>
              {isZh ? "本月活跃投稿 4 / 5 篇" : "4 / 5 active uploads this month"}
            </div>
          </BiliCard>
        </aside>

        {/* Right Analytics & Submission Desk */}
        <main className="min-w-0 space-y-5">
          {/* 4 Analytics KPI Cards */}
          <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                icon: Play,
                label: isZh ? "昨日播放" : "Yesterday Views",
                value: "84,920",
                delta: "+21.4%",
                tone: "cyan" as const,
              },
              {
                icon: Users,
                label: isZh ? "净增粉丝" : "Net Followers",
                value: "+1,940",
                delta: "+14.8%",
                tone: "pink" as const,
              },
              {
                icon: MessageSquareText,
                label: isZh ? "新增弹幕" : "New Danmaku",
                value: "3,218",
                delta: "+32.0%",
                tone: "cyan" as const,
              },
              {
                icon: Coins,
                label: isZh ? "收到投币" : "Coins Earned",
                value: "6,480",
                delta: "+18.6%",
                tone: "coin" as const,
              },
            ].map((kpi) => (
              <BiliCard key={kpi.label} className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12.5px]" style={{ color: "var(--bili-ink-muted)" }}>
                    {kpi.label}
                  </span>
                  <span style={{ color: "var(--bili-ink-muted)" }}>
                    <BiliIcon icon={kpi.icon} size="xs" />
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className="bili-tabular text-[21px] font-bold tracking-[-0.02em]"
                    style={{ fontFamily: "var(--bili-font-display)" }}
                  >
                    {kpi.value}
                  </span>
                  <BiliBadge tone={kpi.tone}>{kpi.delta}</BiliBadge>
                </div>
              </BiliCard>
            ))}
          </div>

          {/* Interactive Video Submission Workbench */}
          <BiliCard className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[15px] font-semibold">
                  {isZh ? "快速稿件投稿台" : "Quick Video Submission"}
                </h2>
                <p className="text-[12.5px]" style={{ color: "var(--bili-ink-muted)" }}>
                  {isZh
                    ? "配置 16:10 封面与分区，提交后即时进入下方稿件管理队列"
                    : "Choose a 16:10 cover and partition to queue a fresh submission below"}
                </p>
              </div>
              {submittedNotice ? (
                <BiliBadge tone="success">{isZh ? "已提交审核队列" : "Queued for Review"}</BiliBadge>
              ) : null}
            </div>

            <form onSubmit={handleSubmitDraft} className="grid gap-5 md:grid-cols-[210px_1fr]">
              <div className="space-y-2">
                <div className="overflow-hidden" style={{ borderRadius: "var(--bili-radius-md)" }}>
                  <BiliThumbArt theme={coverTheme} duration="10:00" tag="1080P60" />
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {UPLOAD_THEMES.map((item) => {
                    const active = coverTheme === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCoverTheme(item.id)}
                        className="bili-control cursor-pointer px-2 py-1 text-[11px] font-medium"
                        style={{
                          borderRadius: "var(--bili-radius-xs)",
                          backgroundColor: active ? "var(--bili-cyan-soft)" : "var(--bili-bg-pill)",
                          color: active ? "var(--bili-cyan-ink)" : "var(--bili-ink-muted)",
                          border: `1px solid ${active ? "var(--bili-cyan-border)" : "transparent"}`,
                        }}
                      >
                        {isZh ? item.zh : item.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-4">
                <div className="space-y-3.5">
                  <BiliTextField
                    id="bili-upload-title"
                    value={videoTitle}
                    onChange={(e) => {
                      setVideoTitle(e.target.value);
                      if (titleError) setTitleError(undefined);
                    }}
                    label={isZh ? "稿件标题" : "Submission Title"}
                    placeholder={
                      isZh
                        ? "例如：【硬件实验】用 FPGA 驱动复古 CRT 显示器"
                        : "e.g. Driving a Vintage CRT Monitor with a Custom FPGA Board"
                    }
                    error={titleError}
                  />

                  <div className="space-y-1.5">
                    <div className="text-[13px] font-medium">{isZh ? "投稿分区" : "Partition"}</div>
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { id: "tech", zh: "科技 · 极客", en: "Tech · DIY" },
                          { id: "game", zh: "游戏 · 独立", en: "Gaming · Indie" },
                          { id: "anime", zh: "番剧 · 杂谈", en: "Anime · Essay" },
                        ] as const
                      ).map((p) => {
                        const active = partition === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setPartition(p.id)}
                            className="bili-control cursor-pointer px-3 py-1.5 text-[12.5px] font-medium"
                            style={{
                              borderRadius: "var(--bili-radius-sm)",
                              backgroundColor: active ? "var(--bili-primary-soft)" : "var(--bili-bg-pill)",
                              color: active ? "var(--bili-primary-text)" : "var(--bili-ink-muted)",
                              border: `1px solid ${active ? "var(--bili-primary-border)" : "var(--bili-border)"}`,
                            }}
                          >
                            {isZh ? p.zh : p.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2">
                  <BiliButton
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setVideoTitle("");
                      setTitleError(undefined);
                    }}
                  >
                    {isZh ? "重置" : "Reset"}
                  </BiliButton>
                  <BiliButton type="submit" variant="cyan" size="sm">
                    <BiliIcon icon={Upload} size="xs" />
                    <span>{isZh ? "提交稿件" : "Queue Upload"}</span>
                  </BiliButton>
                </div>
              </div>
            </form>
          </BiliCard>

          {/* Manuscript Management List */}
          <BiliCard className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[15px] font-semibold">
                {isZh ? "稿件管理" : "Manuscript Management"}
              </h2>

              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", zh: "全部", en: "All" },
                    { id: "approved", zh: "已通过", en: "Published" },
                    { id: "review", zh: "审核中", en: "Review" },
                    { id: "draft", zh: "草稿", en: "Drafts" },
                  ] as const
                ).map((tab) => {
                  const active = statusFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStatusFilter(tab.id)}
                      className="bili-control cursor-pointer px-3 py-1 text-[12px] font-medium"
                      style={{
                        borderRadius: "var(--bili-radius-sm)",
                        backgroundColor: active ? "var(--bili-bg-pill)" : "transparent",
                        color: active ? "var(--bili-ink)" : "var(--bili-ink-muted)",
                      }}
                    >
                      {isZh ? tab.zh : tab.en}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                <thead>
                  <tr
                    className="border-b text-[12px]"
                    style={{ borderColor: "var(--bili-border)", color: "var(--bili-ink-muted)" }}
                  >
                    <th className="py-2.5 pr-4 font-medium">{isZh ? "稿件" : "Video"}</th>
                    <th className="px-3 py-2.5 font-medium">{isZh ? "状态" : "Status"}</th>
                    <th className="px-3 py-2.5 font-medium">{isZh ? "播放" : "Views"}</th>
                    <th className="px-3 py-2.5 font-medium">{isZh ? "弹幕" : "Danmaku"}</th>
                    <th className="py-2.5 pl-3 text-right font-medium">{isZh ? "投币" : "Coins"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "var(--bili-border)" }}>
                  {visibleManuscripts.map((row) => (
                    <tr key={row.id} style={{ borderColor: "var(--bili-border)" }}>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-20 shrink-0 overflow-hidden"
                            style={{ borderRadius: "var(--bili-radius-xs)" }}
                          >
                            <BiliThumbArt theme={row.theme} />
                          </div>
                          <div className="min-w-0">
                            <div className="line-clamp-1 font-medium">{isZh ? row.title.zh : row.title.en}</div>
                            <div className="bili-tabular flex items-center gap-2 text-[11.5px]" style={{ color: "var(--bili-ink-muted)" }}>
                              <span>{isZh ? row.partition.zh : row.partition.en}</span>
                              <span className="font-mono">{row.bvid}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <BiliBadge
                          tone={
                            row.status === "approved"
                              ? "success"
                              : row.status === "review"
                                ? "cyan"
                                : "neutral"
                          }
                        >
                          {row.status === "approved"
                            ? isZh
                              ? "已通过"
                              : "Live"
                            : row.status === "review"
                              ? isZh
                                ? "审核中"
                                : "In Review"
                              : isZh
                                ? "草稿"
                                : "Draft"}
                        </BiliBadge>
                      </td>
                      <td className="bili-tabular px-3 py-3 font-mono text-[12.5px]">
                        {row.plays.toLocaleString()}
                      </td>
                      <td className="bili-tabular px-3 py-3 font-mono text-[12.5px]">
                        {row.danmakus.toLocaleString()}
                      </td>
                      <td
                        className="bili-tabular py-3 pl-3 text-right font-mono text-[12.5px]"
                        style={{ color: row.coins > 0 ? "var(--bili-coin-ink)" : "var(--bili-ink-muted)" }}
                      >
                        {row.coins.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </BiliCard>
        </main>
      </div>
    </div>
  );
}
