import * as React from "react";
import {
  Archive,
  Calendar,
  Check,
  Clock,
  CloudCheck,
  Edit3,
  FileText,
  FolderKanban,
  Inbox,
  Mic,
  Palette,
  Pin,
  Plus,
  Search,
  Share2,
  Sparkles,
  Star,
  Tag,
  X,
} from "lucide-react";
import {
  M3Button,
  M3ExpressiveShape,
  M3FloatingToolbar,
  M3Icon,
  M3PrismMark,
  type M3Locale,
} from "../primitives";

type RailTab = "inbox" | "projects" | "schedule" | "starred";
type NoteId = "n1" | "n2" | "n3" | "n4";

const COPY = {
  zh: {
    appName: "Prism Notes",
    syncBadge: "云端已同步",
    searchPlaceholder: "搜索笔记、标签或团队成员…",
    rail: [
      { id: "inbox" as RailTab, label: "收件箱", icon: Inbox },
      { id: "projects" as RailTab, label: "项目", icon: FolderKanban },
      { id: "schedule" as RailTab, label: "日程", icon: Calendar },
      { id: "starred" as RailTab, label: "星标", icon: Star },
    ],
    filters: [
      { id: "all", label: "全部" },
      { id: "studio", label: "工作室" },
      { id: "podcast", label: "播客节目" },
      { id: "travel", label: "采风行程" },
    ],
    fabActions: [
      { id: "note", label: "新建图文笔记", icon: FileText },
      { id: "voice", label: "语音速记", icon: Mic },
      { id: "board", label: "创建灵感画板", icon: Palette },
    ],
    notes: [
      {
        id: "n1" as NoteId,
        tag: "studio",
        tagLabel: "工作室",
        time: "10:24",
        title: "秋季开放日场地与展陈排期",
        preview: "确认中庭自然光时段、手冲咖啡吧台动线与来宾签到物料清点。",
        body: [
          "上午 10:00 至 12:30 东侧落地窗光线最柔和，适合安排作品册展示与摄影师交流沙龙；下午主展厅切换为暖色聚光。",
          "入口处保留宽敞的签到与导览折页领取区，来宾扫码即可领取电子手册并订阅工作室月报。",
        ],
        checklist: [
          "确认印厂周四前送达 200 份折页与贴纸套装",
          "测试现场双声道音箱与无线麦克风音量",
          "向已报名的 45 位嘉宾发送交通与天气提醒",
        ],
      },
      {
        id: "n2" as NoteId,
        tag: "podcast",
        tagLabel: "播客节目",
        time: "09:15",
        title: "声音漫步 Ep.15 访谈提纲与剪辑笔记",
        preview: "围绕独立书店经营、纸质印刷工艺与城市夜间广播展开三段对谈。",
        body: [
          "开场保留 18 秒雨夜街角环境音作为过渡，随后切入嘉宾介绍与第一段关于社区阅读空间的深度对话。",
          "中段插入现场翻书声与手冲咖啡水声采样，让整期节目保持松弛自然的陪伴感。",
        ],
        checklist: [
          "完成第 24 分钟处的口误剪辑与降噪处理",
          "导出节目时间轴与精选金句图文卡片",
        ],
      },
      {
        id: "n3" as NoteId,
        tag: "travel",
        tagLabel: "采风行程",
        time: "昨天",
        title: "京都深秋四日影像采风计划",
        preview: "整理鸭川清晨、哲学之道与三家独立胶片暗房的拜访时间表。",
        body: [
          "首日轻装步行拍摄清晨市集与木质町屋细节，次日前往岚山高地记录秋叶光影，预留半天拜访本地手工装帧工作室。",
        ],
        checklist: [
          "备齐 4 卷 400 度彩色负片与便携三脚架",
          "确认手工造纸工坊的预约回执邮件",
        ],
      },
      {
        id: "n4" as NoteId,
        tag: "studio",
        tagLabel: "工作室",
        time: "周二",
        title: "十月阅读书单与团队共读会",
        preview: "汇总四本建筑、摄影与产品思维精选书目，周五晚围炉分享。",
        body: [
          "每位成员挑选一个章节整理三分钟口头分享与两张配图，结束后把全部读书卡片归档至共享书架。",
        ],
        checklist: ["提前订购周五共读会的手工司康与冷萃茶"],
      },
    ],
    pinnedLabel: "置顶笔记",
    checklistTitle: "执行清单",
    toolbar: { edit: "编辑", pin: "置顶", share: "共享", archive: "归档" },
    fabNewToast: "已创建草稿：",
  },
  en: {
    appName: "Prism Notes",
    syncBadge: "Synced",
    searchPlaceholder: "Search notes, tags, or teammates...",
    rail: [
      { id: "inbox" as RailTab, label: "Inbox", icon: Inbox },
      { id: "projects" as RailTab, label: "Projects", icon: FolderKanban },
      { id: "schedule" as RailTab, label: "Schedule", icon: Calendar },
      { id: "starred" as RailTab, label: "Starred", icon: Star },
    ],
    filters: [
      { id: "all", label: "All" },
      { id: "studio", label: "Studio" },
      { id: "podcast", label: "Podcast" },
      { id: "travel", label: "Field Trip" },
    ],
    fabActions: [
      { id: "note", label: "New Rich Note", icon: FileText },
      { id: "voice", label: "Voice Capture", icon: Mic },
      { id: "board", label: "Moodboard", icon: Palette },
    ],
    notes: [
      {
        id: "n1" as NoteId,
        tag: "studio",
        tagLabel: "Studio",
        time: "10:24",
        title: "Autumn Open Studio Schedule & Floorplan",
        preview: "Confirm courtyard morning lighting, pour-over coffee bar flow, and welcome kits.",
        body: [
          "Morning sunlight fills the east gallery from 10:00 to 12:30, making it ideal for portfolio reviews and print browsing before switching to warm afternoon lighting.",
          "Keep the entrance table spacious for printed zines and quick QR check-in so guests can grab the digital map right away.",
        ],
        checklist: [
          "Confirm Thursday delivery of 200 printed booklets and sticker packs",
          "Sound-check stereo speakers and wireless handheld mic",
          "Send weather and transit reminder to 45 RSVP guests",
        ],
      },
      {
        id: "n2" as NoteId,
        tag: "podcast",
        tagLabel: "Podcast",
        time: "09:15",
        title: "Soundwalk Ep. 15 Interview & Edit Notes",
        preview: "Three-part conversation on neighborhood bookshops, letterpress craft, and late-night radio.",
        body: [
          "Open with 18 seconds of rain-soaked street ambience before introducing our guest and diving into community reading rooms.",
          "Weave short field recordings of turning pages and kettle pours between chapters to keep the episode warm and unhurried.",
        ],
        checklist: [
          "Trim brief mic bump at 24:10 and balance dialogue loudness",
          "Export chapter markers and quote cards for show notes",
        ],
      },
      {
        id: "n3" as NoteId,
        tag: "travel",
        tagLabel: "Field Trip",
        time: "Yesterday",
        title: "Kyoto Four-Day Autumn Photo Itinerary",
        preview: "Morning walks along the Kamo River, quiet temples, and three indie film labs.",
        body: [
          "Pack light on day one for early market textures and timber facades; reserve afternoon hours on day two for the handmade bookbinding workshop.",
        ],
        checklist: [
          "Pack four rolls of ISO 400 color negative film and travel tripod",
          "Double-check paper mill studio reservation confirmation",
        ],
      },
      {
        id: "n4" as NoteId,
        tag: "studio",
        tagLabel: "Studio",
        time: "Tue",
        title: "October Studio Reading Circle Picks",
        preview: "Four essays and monographs on architecture, street photography, and craft.",
        body: [
          "Each teammate brings one favorite passage and two reference photos for Friday evening's discussion before archiving notes to the shared shelf.",
        ],
        checklist: ["Pre-order pastries and cold brew for Friday's session"],
      },
    ],
    pinnedLabel: "Pinned",
    checklistTitle: "Action Checklist",
    toolbar: { edit: "Edit", pin: "Pin", share: "Share", archive: "Archive" },
    fabNewToast: "Created draft: ",
  },
} as const;

export default function Material3WorkspaceExample({ locale = "zh" }: { locale?: M3Locale }) {
  const t = COPY[locale];
  const [railTab, setRailTab] = React.useState<RailTab>("inbox");
  const [filter, setFilter] = React.useState<string>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<NoteId>("n1");
  const [fabOpen, setFabOpen] = React.useState(false);
  const [toolbarAction, setToolbarAction] = React.useState("edit");
  const [checkedMap, setCheckedMap] = React.useState<Record<string, boolean>>({
    "n1-0": true,
    "n2-0": true,
  });
  const [statusToast, setStatusToast] = React.useState("");

  const filteredNotes = t.notes.filter((n) => {
    const matchTag = filter === "all" || n.tag === filter;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q || n.title.toLowerCase().includes(q) || n.preview.toLowerCase().includes(q);
    return matchTag && matchQ;
  });

  const activeNote =
    t.notes.find((n) => n.id === selectedId) ?? filteredNotes[0] ?? t.notes[0];

  return (
    <div
      data-m3-seed="sage"
      style={{
        backgroundColor: "var(--m3-surface)",
        color: "var(--m3-on-surface)",
        fontFamily: "var(--m3-font-body)",
      }}
      className="min-h-full transition-colors duration-200"
    >
      <div className="flex min-h-[680px] flex-col md:flex-row">
        {/* Navigation Rail (desktop) / Compact Capsule Bar (mobile) */}
        <aside
          style={{
            backgroundColor: "var(--m3-surface-container-low)",
            borderColor: "var(--m3-outline-variant)",
          }}
          className="flex shrink-0 flex-row items-center justify-between gap-2 border-b px-3 py-2.5 md:w-[88px] md:flex-col md:justify-start md:gap-5 md:border-r md:border-b-0 md:px-2 md:py-5"
        >
          <div className="flex items-center gap-2 md:flex-col md:gap-4">
            <M3PrismMark className="h-7 w-7" />

            {/* Expandable FAB Menu trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setFabOpen((v) => !v)}
                aria-expanded={fabOpen}
                aria-label="Create new"
                style={{
                  backgroundColor: fabOpen ? "var(--m3-primary)" : "var(--m3-primary-container)",
                  color: fabOpen
                    ? "var(--m3-on-primary)"
                    : "var(--m3-on-primary-container-vibrant)",
                  boxShadow: "var(--m3-elev-2)",
                  borderRadius: fabOpen ? "9999px" : "16px",
                }}
                className="m3-state-layer m3-focus inline-flex h-11 w-11 items-center justify-center md:h-14 md:w-14"
              >
                <M3Icon icon={fabOpen ? X : Plus} size="lg" />
              </button>

              {fabOpen ? (
                <div
                  role="menu"
                  className="absolute top-full left-0 z-30 mt-2 flex flex-col items-start gap-2 md:top-0 md:left-full md:mt-0 md:ml-3"
                >
                  {t.fabActions.map((act, idx) => (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => {
                        setFabOpen(false);
                        setStatusToast(`${t.fabNewToast}${act.label}`);
                      }}
                      style={{
                        backgroundColor: "var(--m3-primary-container)",
                        color: "var(--m3-on-primary-container)",
                        boxShadow: "var(--m3-elev-3)",
                        animationDelay: `${idx * 45}ms`,
                      }}
                      className="m3-fab-item-in m3-focus inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap hover:brightness-95"
                    >
                      <M3Icon icon={act.icon} size="sm" />
                      <span>{act.label}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <nav
            aria-label="Navigation Rail"
            className="flex flex-row items-center gap-1 md:flex-col md:gap-2.5"
          >
            {t.rail.map((item) => {
              const active = railTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRailTab(item.id)}
                  className="m3-focus flex flex-col items-center gap-1 rounded-[14px] px-1.5 py-1"
                >
                  <span
                    style={{
                      backgroundColor: active
                        ? "var(--m3-secondary-container)"
                        : "transparent",
                      color: active
                        ? "var(--m3-on-secondary-container)"
                        : "var(--m3-on-surface-variant)",
                    }}
                    className="m3-rail-pill flex h-8 w-11 items-center justify-center rounded-full md:w-14"
                  >
                    <M3Icon icon={item.icon} size="md" strokeWidth={active ? 2.1 : 1.75} />
                  </span>
                  <span
                    style={{
                      color: active
                        ? "var(--m3-on-surface)"
                        : "var(--m3-on-surface-variant)",
                    }}
                    className="hidden text-[11px] font-medium md:inline"
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Adaptive Two-Pane Workspace */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Search Pill Bar + Cloud Sync Status */}
          <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
            <div
              style={{ backgroundColor: "var(--m3-surface-container-high)" }}
              className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-full px-4 sm:max-w-md"
            >
              <M3Icon icon={Search} size="sm" className="text-[var(--m3-on-surface-variant)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full min-w-0 bg-transparent text-sm text-[var(--m3-on-surface)] placeholder:text-[var(--m3-on-surface-variant)] focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="m3-focus rounded-full text-[var(--m3-on-surface-variant)]"
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              ) : null}
            </div>

            <div
              style={{
                backgroundColor: "var(--m3-surface-container-low)",
                color: "var(--m3-on-surface-variant)",
                borderColor: "var(--m3-outline-variant)",
              }}
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium"
            >
              <M3Icon icon={CloudCheck} size="xs" className="text-[var(--m3-primary)]" />
              <span>{t.syncBadge}</span>
            </div>
          </header>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 px-4 pb-3 sm:px-6">
            {t.filters.map((chip) => {
              const active = filter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setFilter(chip.id)}
                  style={{
                    backgroundColor: active
                      ? "var(--m3-secondary-container)"
                      : "transparent",
                    color: active
                      ? "var(--m3-on-secondary-container)"
                      : "var(--m3-on-surface-variant)",
                    borderColor: active ? "transparent" : "var(--m3-outline)",
                  }}
                  className="m3-state-layer m3-focus inline-flex h-8 items-center gap-1.5 rounded-[10px] border px-3 text-xs font-medium"
                >
                  {active ? <Check size={13} strokeWidth={2.5} /> : null}
                  <span>{chip.label}</span>
                </button>
              );
            })}
            {statusToast ? (
              <span
                style={{
                  backgroundColor: "var(--m3-tertiary-container)",
                  color: "var(--m3-on-tertiary-container)",
                }}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
              >
                <Sparkles size={12} />
                <span>{statusToast}</span>
              </span>
            ) : null}
          </div>

          {/* Master-Detail Split Grid */}
          <div className="grid flex-1 gap-4 px-4 pb-6 sm:px-6 lg:grid-cols-[310px_1fr]">
            {/* Master List */}
            <div className="min-w-0 space-y-2.5">
              {filteredNotes.map((note) => {
                const selected = note.id === activeNote.id;
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => setSelectedId(note.id)}
                    style={{
                      backgroundColor: selected
                        ? "var(--m3-secondary-container)"
                        : "var(--m3-surface-container-low)",
                      color: selected
                        ? "var(--m3-on-secondary-container)"
                        : "var(--m3-on-surface)",
                    }}
                    className="m3-state-layer m3-focus flex w-full flex-col gap-1.5 rounded-[22px] p-4 text-left"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        style={{
                          backgroundColor: selected
                            ? "var(--m3-surface-container-lowest)"
                            : "var(--m3-surface-container-high)",
                          color: "var(--m3-primary)",
                        }}
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-medium"
                      >
                        <Tag size={10} />
                        {note.tagLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 opacity-75">
                        <Clock size={11} />
                        {note.time}
                      </span>
                    </div>
                    <div
                      style={{ fontFamily: "var(--m3-font-display)" }}
                      className="text-sm font-semibold leading-snug"
                    >
                      {note.title}
                    </div>
                    <p className="line-clamp-2 text-xs leading-relaxed opacity-80">
                      {note.preview}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Detail Reading & Editing Surface + Docked Toolbar */}
            <article
              style={{ backgroundColor: "var(--m3-surface-container-lowest)" }}
              className="flex min-w-0 flex-col justify-between gap-6 rounded-[28px] p-5 sm:p-7"
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{
                          backgroundColor: "var(--m3-tertiary-container)",
                          color: "var(--m3-on-tertiary-container)",
                        }}
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                      >
                        <Pin size={11} />
                        {t.pinnedLabel}
                      </span>
                      <span className="text-xs text-[var(--m3-on-surface-variant)]">
                        {activeNote.tagLabel} · {activeNote.time}
                      </span>
                    </div>
                    <h2
                      style={{ fontFamily: "var(--m3-font-display)" }}
                      className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl"
                    >
                      {activeNote.title}
                    </h2>
                  </div>

                  <M3ExpressiveShape
                    shape="cookie-8"
                    size={46}
                    fill="var(--m3-primary-container)"
                    color="var(--m3-on-primary-container-vibrant)"
                  >
                    <M3Icon icon={Sparkles} size="sm" />
                  </M3ExpressiveShape>
                </div>

                <div className="space-y-3 text-sm leading-relaxed text-[var(--m3-on-surface-variant)]">
                  {activeNote.body.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                {/* Interactive Checklist Container */}
                <div
                  style={{ backgroundColor: "var(--m3-surface-container-low)" }}
                  className="space-y-2.5 rounded-[22px] p-4"
                >
                  <div className="text-xs font-semibold text-[var(--m3-on-surface)]">
                    {t.checklistTitle}
                  </div>
                  <div className="space-y-1.5">
                    {activeNote.checklist.map((item, idx) => {
                      const key = `${activeNote.id}-${idx}`;
                      const checked = Boolean(checkedMap[key]);
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }))
                          }
                          className="m3-focus flex w-full items-center gap-3 rounded-[14px] px-2.5 py-2 text-left text-[13.5px] transition-colors hover:bg-[var(--m3-state-hover)]"
                        >
                          <span
                            style={{
                              backgroundColor: checked ? "var(--m3-primary)" : "transparent",
                              borderColor: checked
                                ? "var(--m3-primary)"
                                : "var(--m3-outline)",
                              color: "var(--m3-on-primary)",
                            }}
                            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border-2 transition-colors"
                          >
                            {checked ? <Check size={12} strokeWidth={3} /> : null}
                          </span>
                          <span
                            className={
                              checked
                                ? "line-through text-[var(--m3-on-surface-variant)] opacity-75"
                                : "text-[var(--m3-on-surface)]"
                            }
                          >
                            {item}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Docked Action Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <M3FloatingToolbar
                  vibrant
                  activeId={toolbarAction}
                  onSelect={(id) => {
                    setToolbarAction(id);
                    const labelMap: Record<string, string> = {
                      edit: t.toolbar.edit,
                      pin: t.toolbar.pin,
                      share: t.toolbar.share,
                      archive: t.toolbar.archive,
                    };
                    setStatusToast(
                      locale === "zh"
                        ? `已切换至：${labelMap[id] ?? id}`
                        : `Active mode: ${labelMap[id] ?? id}`
                    );
                  }}
                  items={[
                    { id: "edit", label: t.toolbar.edit, icon: Edit3 },
                    { id: "pin", label: t.toolbar.pin, icon: Pin },
                    { id: "share", label: t.toolbar.share, icon: Share2 },
                    { id: "archive", label: t.toolbar.archive, icon: Archive },
                  ]}
                />

                <M3Button
                  variant="tonal"
                  size="sm"
                  onClick={() =>
                    setStatusToast(locale === "zh" ? "已同步至云端工作区" : "Synced to workspace")
                  }
                >
                  <M3Icon icon={Share2} size="xs" />
                  {t.toolbar.share}
                </M3Button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
