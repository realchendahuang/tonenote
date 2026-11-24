import {
  BarChart3,
  Eye,
  FileText,
  Flame,
  Heart,
  ImagePlus,
  LayoutDashboard,
  Plus,
  TrendingUp,
  Users,
} from "lucide-react";
import * as React from "react";
import {
  RedNoteMark,
  XhsBadge,
  XhsButton,
  XhsCard,
  XhsIcon,
  XhsNoteArt,
  XhsTextField,
  type XhsNoteArtTheme,
} from "../primitives";

interface StudioNoteRow {
  id: string;
  title: { zh: string; en: string };
  theme: XhsNoteArtTheme;
  status: "published" | "review" | "draft";
  exposure: number;
  ctr: string;
  likes: number;
  collects: number;
  date: string;
}

const INITIAL_STUDIO_NOTES: StudioNoteRow[] = [
  {
    id: "st-1",
    title: {
      zh: "雨天手冲一杯浅烘耶加雪菲，把窗边调成温柔的暖色",
      en: "Rainy-morning washed Yirgacheffe pour-over by the window",
    },
    theme: "pour-over",
    status: "published",
    exposure: 48290,
    ctr: "14.6%",
    likes: 2418,
    collects: 1126,
    date: "2026-11-22",
  },
  {
    id: "st-2",
    title: {
      zh: "景德镇淘到的手作粗陶花器，插一枝南天竹就很出片",
      en: "Handmade coarse stoneware vase from Jingdezhen",
    },
    theme: "ceramic-craft",
    status: "published",
    exposure: 36140,
    ctr: "12.9%",
    likes: 1842,
    collects: 1590,
    date: "2026-11-19",
  },
  {
    id: "st-3",
    title: {
      zh: "免烤箱宇治抹茶生巧塔，微苦回甘零失败家庭配方",
      en: "No-bake Uji matcha ganache tart recipe",
    },
    theme: "matcha-tart",
    status: "review",
    exposure: 1240,
    ctr: "9.8%",
    likes: 64,
    collects: 42,
    date: "2026-11-24",
  },
  {
    id: "st-4",
    title: {
      zh: "冬季租房暖光软装清单（待补图）",
      en: "Warm winter apartment lighting checklist (WIP)",
    },
    theme: "studio-plant",
    status: "draft",
    exposure: 0,
    ctr: "—",
    likes: 0,
    collects: 0,
    date: "2026-11-24",
  },
];

const COVER_PRESETS: Array<{ id: XhsNoteArtTheme; zh: string; en: string }> = [
  { id: "pour-over", zh: "手冲咖啡", en: "Pour-Over" },
  { id: "desk-setup", zh: "极简书桌", en: "Minimal Desk" },
  { id: "ceramic-craft", zh: "手作陶瓷", en: "Stoneware" },
  { id: "kyoto-autumn", zh: "秋日旅行", en: "Autumn Travel" },
];

export default function XiaohongshuCreatorStudio({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [navTab, setNavTab] = React.useState<"overview" | "publish" | "notes">("overview");
  const [filter, setFilter] = React.useState<"all" | "published" | "review" | "draft">("all");
  const [rows, setRows] = React.useState<StudioNoteRow[]>(INITIAL_STUDIO_NOTES);

  // Quick Note Draft Publisher
  const [draftTitle, setDraftTitle] = React.useState("");
  const [draftTag, setDraftTag] = React.useState(isZh ? "#周末慢生活" : "#SlowWeekend");
  const [draftTheme, setDraftTheme] = React.useState<XhsNoteArtTheme>("desk-setup");
  const [titleErr, setTitleErr] = React.useState<string | undefined>();
  const [publishSuccess, setPublishSuccess] = React.useState(false);

  const filteredRows = rows.filter((r) => filter === "all" || r.status === filter);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftTitle.trim();
    if (cleaned.length < 4) {
      setTitleErr(isZh ? "笔记标题请至少输入 4 个字" : "Title must be at least 4 characters");
      return;
    }
    setTitleErr(undefined);
    const created: StudioNoteRow = {
      id: `st-${Date.now()}`,
      title: { zh: cleaned, en: cleaned },
      theme: draftTheme,
      status: "published",
      exposure: 1850,
      ctr: "13.2%",
      likes: 128,
      collects: 74,
      date: "2026-11-24",
    };
    setRows((prev) => [created, ...prev]);
    setDraftTitle("");
    setPublishSuccess(true);
    window.setTimeout(() => setPublishSuccess(false), 2600);
  };

  return (
    <div
      className="min-h-full pb-24"
      style={{
        backgroundColor: "var(--xhs-bg-surface)",
        color: "var(--xhs-ink)",
        fontFamily: "var(--xhs-font-sans)",
      }}
    >
      {/* Creator Studio Top Bar */}
      <header
        className="border-b px-4 py-3.5 sm:px-8"
        style={{
          backgroundColor: "var(--xhs-bg-canvas)",
          borderColor: "var(--xhs-border)",
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span style={{ color: "var(--xhs-primary)" }}>
              <RedNoteMark className="h-8 w-8" />
            </span>
            <div>
              <div
                className="text-[16px] font-semibold tracking-[-0.015em]"
                style={{ fontFamily: "var(--xhs-font-display)" }}
              >
                {isZh ? "小红书创作服务平台" : "Xiaohongshu Creator Studio"}
              </div>
              <div className="text-[11.5px]" style={{ color: "var(--xhs-ink-muted)" }}>
                {isZh ? "创作者：林栖日常 · 粉丝 18,420" : "Creator: LinQi Daily · 18,420 followers"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <XhsBadge tone="success">
              <XhsIcon icon={TrendingUp} size="xs" />
              <span>{isZh ? "本周成长指数 92" : "Creator Score 92"}</span>
            </XhsBadge>
            <XhsButton variant="primary" size="sm" onClick={() => setNavTab("publish")}>
              <XhsIcon icon={Plus} size="xs" />
              <span>{isZh ? "发布图文笔记" : "New Note"}</span>
            </XhsButton>
          </div>
        </div>
      </header>

      {/* Main Two-Column Studio Workspace */}
      <div className="mx-auto grid max-w-6xl gap-5 px-4 pt-6 sm:px-8 lg:grid-cols-[210px_1fr]">
        {/* Left Studio Sidebar */}
        <aside className="space-y-3">
          <XhsCard elevated className="space-y-1 p-2.5">
            {(
              [
                { id: "overview", icon: LayoutDashboard, zh: "数据总览", en: "Overview" },
                { id: "publish", icon: ImagePlus, zh: "快速发文", en: "Quick Publish" },
                { id: "notes", icon: FileText, zh: "笔记管理", en: "Manage Notes" },
              ] as const
            ).map((item) => {
              const active = navTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setNavTab(item.id)}
                  className="xhs-control flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2.5 text-[13.5px] font-medium"
                  style={{
                    borderRadius: "var(--xhs-radius-md)",
                    backgroundColor: active ? "var(--xhs-primary-soft)" : "transparent",
                    color: active ? "var(--xhs-primary-text)" : "var(--xhs-ink-secondary)",
                  }}
                >
                  <XhsIcon icon={item.icon} size="sm" />
                  <span>{isZh ? item.zh : item.en}</span>
                </button>
              );
            })}
          </XhsCard>

          <XhsCard elevated className="space-y-2.5 p-4">
            <div className="flex items-center gap-1.5 text-[13px] font-semibold">
              <span style={{ color: "var(--xhs-primary)" }}>
                <XhsIcon icon={Flame} size="xs" />
              </span>
              <span>{isZh ? "本周热门灵感" : "Trending Prompts"}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(isZh
                ? ["#冬日暖饮计划", "#桌面美学", "#手作陶瓷", "#城市散步"]
                : ["#WinterDrinks", "#DeskMood", "#CeramicCraft", "#CityWalk"]
              ).map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => {
                    setDraftTag(topic);
                    setNavTab("publish");
                  }}
                  className="xhs-control cursor-pointer px-2.5 py-1 text-[11.5px] font-medium"
                  style={{
                    borderRadius: "var(--xhs-radius-pill)",
                    backgroundColor: "var(--xhs-bg-pill)",
                    color: "var(--xhs-ink-secondary)",
                  }}
                >
                  {topic}
                </button>
              ))}
            </div>
          </XhsCard>
        </aside>

        {/* Right Analytics & Composer Content */}
        <main className="min-w-0 space-y-5">
          {/* 4 KPI Data Cards (Measured #00AB47 positive trend pills) */}
          <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                icon: Eye,
                label: isZh ? "近 7 日曝光" : "7-Day Exposure",
                value: "128,420",
                delta: "+18.4%",
              },
              {
                icon: Users,
                label: isZh ? "新增关注" : "New Followers",
                value: "1,286",
                delta: "+12.1%",
              },
              {
                icon: Heart,
                label: isZh ? "赞藏总数" : "Likes & Saves",
                value: "8,940",
                delta: "+24.8%",
              },
              {
                icon: BarChart3,
                label: isZh ? "平均点击率" : "Avg. Cover CTR",
                value: "13.4%",
                delta: "+2.3%",
              },
            ].map((kpi) => (
              <XhsCard elevated key={kpi.label} className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12.5px]" style={{ color: "var(--xhs-ink-muted)" }}>
                    {kpi.label}
                  </span>
                  <span style={{ color: "var(--xhs-ink-muted)" }}>
                    <XhsIcon icon={kpi.icon} size="xs" />
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className="xhs-tabular text-[22px] font-bold tracking-[-0.02em]"
                    style={{ fontFamily: "var(--xhs-font-display)" }}
                  >
                    {kpi.value}
                  </span>
                  <span
                    className="xhs-tabular px-2 py-0.5 text-[11px] font-semibold"
                    style={{
                      borderRadius: "var(--xhs-radius-pill)",
                      backgroundColor: "var(--xhs-success-soft)",
                      color: "var(--xhs-success-ink)",
                    }}
                  >
                    {kpi.delta}
                  </span>
                </div>
              </XhsCard>
            ))}
          </div>

          {/* Interactive Draft Composer Card */}
          <XhsCard elevated className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[15px] font-semibold">
                  {isZh ? "快速发布图文笔记" : "Quick Visual Note Composer"}
                </h2>
                <p className="text-[12.5px]" style={{ color: "var(--xhs-ink-muted)" }}>
                  {isZh
                    ? "选择封面风格并填写标题与话题，立即同步到下方笔记管理列表"
                    : "Pick a cover aesthetic, add title and tag, then publish straight to your table"}
                </p>
              </div>
              {publishSuccess ? (
                <XhsBadge tone="success">{isZh ? "已发布到发现流" : "Published to Explore"}</XhsBadge>
              ) : null}
            </div>

            <form onSubmit={handlePublish} className="grid gap-5 md:grid-cols-[164px_1fr]">
              <div className="space-y-2">
                <div
                  className="overflow-hidden border"
                  style={{
                    borderRadius: "var(--xhs-radius-card)",
                    borderColor: "var(--xhs-border)",
                  }}
                >
                  <XhsNoteArt theme={draftTheme} aspect="3/4" badge={isZh ? "封面" : "Cover"} />
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {COVER_PRESETS.map((preset) => {
                    const active = draftTheme === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setDraftTheme(preset.id)}
                        className="xhs-control cursor-pointer px-2 py-1 text-[11px] font-medium"
                        style={{
                          borderRadius: "var(--xhs-radius-sm)",
                          backgroundColor: active ? "var(--xhs-primary-soft)" : "var(--xhs-bg-pill)",
                          color: active ? "var(--xhs-primary-text)" : "var(--xhs-ink-secondary)",
                          border: `1px solid ${active ? "var(--xhs-primary-border)" : "transparent"}`,
                        }}
                      >
                        {isZh ? preset.zh : preset.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-3.5">
                <div className="space-y-3.5">
                  <XhsTextField
                    id="xhs-studio-title"
                    value={draftTitle}
                    onChange={(e) => {
                      setDraftTitle(e.target.value);
                      if (titleErr) setTitleErr(undefined);
                    }}
                    label={isZh ? "笔记标题" : "Note Title"}
                    placeholder={
                      isZh
                        ? "例如：秋日窗边手冲咖啡与原木书桌整理"
                        : "e.g. Autumn window pour-over and oak desk refresh"
                    }
                    error={titleErr}
                  />
                  <XhsTextField
                    id="xhs-studio-tag"
                    value={draftTag}
                    onChange={(e) => setDraftTag(e.target.value)}
                    label={isZh ? "推荐话题标签" : "Topic Tag"}
                    placeholder="#周末慢生活"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                  <XhsButton
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setDraftTitle("");
                      setTitleErr(undefined);
                    }}
                  >
                    {isZh ? "清空" : "Clear"}
                  </XhsButton>
                  <XhsButton type="submit" variant="primary" size="sm">
                    {isZh ? "立即发布" : "Publish Now"}
                  </XhsButton>
                </div>
              </div>
            </form>
          </XhsCard>

          {/* Note Management Performance Table */}
          <XhsCard elevated className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[15px] font-semibold">
                {isZh ? "笔记数据与状态管理" : "Published Notes & Telemetry"}
              </h2>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", zh: "全部", en: "All" },
                    { id: "published", zh: "已发布", en: "Published" },
                    { id: "review", zh: "审核中", en: "In Review" },
                    { id: "draft", zh: "草稿箱", en: "Drafts" },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilter(tab.id)}
                      className="xhs-control cursor-pointer px-3 py-1 text-[12px] font-medium"
                      style={{
                        borderRadius: "var(--xhs-radius-pill)",
                        backgroundColor: active ? "var(--xhs-bg-pill)" : "transparent",
                        color: active ? "var(--xhs-ink)" : "var(--xhs-ink-muted)",
                      }}
                    >
                      {isZh ? tab.zh : tab.en}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] border-collapse text-left text-[13px]">
                <thead>
                  <tr
                    className="border-b text-[12px]"
                    style={{ borderColor: "var(--xhs-border)", color: "var(--xhs-ink-muted)" }}
                  >
                    <th className="py-2.5 pr-4 font-medium">{isZh ? "笔记" : "Note"}</th>
                    <th className="px-3 py-2.5 font-medium">{isZh ? "状态" : "Status"}</th>
                    <th className="px-3 py-2.5 font-medium">{isZh ? "曝光" : "Exposure"}</th>
                    <th className="px-3 py-2.5 font-medium">{isZh ? "点击率" : "CTR"}</th>
                    <th className="py-2.5 pl-3 text-right font-medium">{isZh ? "赞 / 藏" : "Likes / Saves"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "var(--xhs-border)" }}>
                  {filteredRows.map((row) => (
                    <tr key={row.id} style={{ borderColor: "var(--xhs-border)" }}>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="h-11 w-11 shrink-0 overflow-hidden"
                            style={{ borderRadius: "var(--xhs-radius-sm)" }}
                          >
                            <XhsNoteArt theme={row.theme} aspect="1/1" />
                          </div>
                          <div className="min-w-0">
                            <div className="line-clamp-1 font-medium">{isZh ? row.title.zh : row.title.en}</div>
                            <div className="xhs-tabular font-mono text-[11px]" style={{ color: "var(--xhs-ink-muted)" }}>
                              {row.date}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <XhsBadge
                          tone={
                            row.status === "published"
                              ? "success"
                              : row.status === "review"
                                ? "warning"
                                : "neutral"
                          }
                        >
                          {row.status === "published"
                            ? isZh
                              ? "已发布"
                              : "Live"
                            : row.status === "review"
                              ? isZh
                                ? "审核中"
                                : "Review"
                              : isZh
                                ? "草稿"
                                : "Draft"}
                        </XhsBadge>
                      </td>
                      <td className="xhs-tabular px-3 py-3 font-mono text-[12.5px]">
                        {row.exposure.toLocaleString()}
                      </td>
                      <td
                        className="xhs-tabular px-3 py-3 font-mono text-[12.5px]"
                        style={{ color: row.status === "published" ? "var(--xhs-success-ink)" : "var(--xhs-ink-muted)" }}
                      >
                        {row.ctr}
                      </td>
                      <td className="xhs-tabular py-3 pl-3 text-right font-mono text-[12.5px]">
                        {row.likes.toLocaleString()} / {row.collects.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </XhsCard>
        </main>
      </div>
    </div>
  );
}
