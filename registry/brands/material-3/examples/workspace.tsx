import * as React from "react";
import {
  Archive,
  Calendar,
  Check,
  Clock,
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
  M3SeedSwitcher,
  type M3Locale,
  type M3SeedId,
} from "../primitives";

type RailTab = "inbox" | "projects" | "schedule" | "starred";
type NoteId = "n1" | "n2" | "n3" | "n4";

const COPY = {
  zh: {
    appName: "Prism Notes",
    searchPlaceholder: "搜索笔记、标签或团队成员…",
    rail: [
      { id: "inbox" as RailTab, label: "收件箱", icon: Inbox },
      { id: "projects" as RailTab, label: "项目", icon: FolderKanban },
      { id: "schedule" as RailTab, label: "日程", icon: Calendar },
      { id: "starred" as RailTab, label: "星标", icon: Star },
    ],
    filters: [
      { id: "all", label: "全部" },
      { id: "design", label: "设计规范" },
      { id: "motion", label: "弹簧动效" },
      { id: "release", label: "发布计划" },
    ],
    fabActions: [
      { id: "note", label: "新建色调笔记", icon: FileText },
      { id: "voice", label: "语音速记", icon: Mic },
      { id: "palette", label: "生成动态色板", icon: Palette },
    ],
    notes: [
      {
        id: "n1" as NoteId,
        tag: "design",
        tagLabel: "设计规范",
        time: "10:24",
        title: "M3 Expressive 动态表面阶梯走查",
        preview: "确认 5 级 surface-container 在鼠尾草青与陶土种子下的暗黑模式对比度。",
        body: [
          "所有主列表卡片使用 --m3-surface-container-low，选中项平滑切换至 --m3-secondary-container，使阅读焦点无需依赖粗重边框或深黑阴影。",
          "在 390px 窄屏视口下，左侧 80px 导航轨自动折叠为顶部胶囊导航，确保零横向溢出与 48px 触控热区。",
        ],
        checklist: [
          "校准 4 组动态种子色的 WCAG AA 对比度",
          "验证 56×32px 导航胶囊的弹簧宽度过渡",
          "为底部悬浮工具栏增加鲜明 Primary 容器模式",
        ],
      },
      {
        id: "n2" as NoteId,
        tag: "motion",
        tagLabel: "弹簧动效",
        time: "09:15",
        title: "Spatial 空间弹簧 vs Effects 阻尼参数",
        preview: "Fast Spatial 锁定 ζ=0.6, k=800；颜色状态层采用 ζ=1.0 零过冲。",
        body: [
          "FAB 菜单绽放与分裂按钮旋转箭头使用 Expressive Fast Spatial（380ms linear() 弹簧），带来富有生命力的轻微回弹。",
          "所有背景色与文字透明度过渡严格走 Effects Fast（150ms），避免高频切换时出现色相闪烁。",
        ],
        checklist: [
          "在 prefers-reduced-motion 下折叠全部弹簧位移",
          "补齐 3× 慢放验证轨道",
        ],
      },
      {
        id: "n3" as NoteId,
        tag: "release",
        tagLabel: "发布计划",
        time: "昨天",
        title: "Q4 多端组件库同步清单",
        preview: "Compose 1.5、Flutter 与 Web CSS Tokens 同步至统一有机形状集。",
        body: [
          "同步 8 瓣饼干、4 叶草与 12 瓣花朵 SVG 几何容器至跨平台设计套件，用于头像、音乐封面与状态空态。",
        ],
        checklist: [
          "导出 tokens.css 与 JSON 变量表",
          "完成中英双语排印与 Roboto Flex 字重审校",
        ],
      },
      {
        id: "n4" as NoteId,
        tag: "design",
        tagLabel: "设计规范",
        time: "周二",
        title: "悬浮胶囊工具栏（Floating Toolbar）交互规则",
        preview: "取代底部通栏，按滚动方向轻盈停靠并与主 FAB 保持 10px 视觉节奏。",
        body: [
          "悬浮工具栏优先展示 4 个高频核心操作，激活按钮以高对比胶囊展开文案，非激活项保持简洁图标，降低视觉负担。",
        ],
        checklist: ["确认键盘 Tab 聚焦环颜色清晰可见"],
      },
    ],
    pinnedLabel: "置顶笔记",
    checklistTitle: "执行清单",
    toolbar: { edit: "编辑", pin: "置顶", share: "共享", archive: "归档" },
    fabNewToast: "已创建草稿：",
  },
  en: {
    appName: "Prism Notes",
    searchPlaceholder: "Search notes, tags, or teammates...",
    rail: [
      { id: "inbox" as RailTab, label: "Inbox", icon: Inbox },
      { id: "projects" as RailTab, label: "Projects", icon: FolderKanban },
      { id: "schedule" as RailTab, label: "Schedule", icon: Calendar },
      { id: "starred" as RailTab, label: "Starred", icon: Star },
    ],
    filters: [
      { id: "all", label: "All" },
      { id: "design", label: "Design Spec" },
      { id: "motion", label: "Springs" },
      { id: "release", label: "Release" },
    ],
    fabActions: [
      { id: "note", label: "New Tonal Note", icon: FileText },
      { id: "voice", label: "Voice Capture", icon: Mic },
      { id: "palette", label: "Seed Palette", icon: Palette },
    ],
    notes: [
      {
        id: "n1" as NoteId,
        tag: "design",
        tagLabel: "Design Spec",
        time: "10:24",
        title: "M3 Expressive Tonal Elevation Audit",
        preview: "Verify all 5 surface-container tiers across Sage Teal and Terracotta dark modes.",
        body: [
          "Master list rows sit on --m3-surface-container-low while the selected item transitions cleanly into --m3-secondary-container—eliminating noisy borders and harsh elevation shadows.",
          "At 390px mobile widths, the 80px Navigation Rail folds gracefully into a horizontal capsule strip with zero overflow.",
        ],
        checklist: [
          "Audit WCAG AA ink contrast across all 4 HCT seeds",
          "Verify 56×32px Navigation Rail active indicator spring",
          "Toggle Vibrant Primary container mode on Floating Toolbar",
        ],
      },
      {
        id: "n2" as NoteId,
        tag: "motion",
        tagLabel: "Springs",
        time: "09:15",
        title: "Spatial Bounce vs Critically Damped Effects",
        preview: "Lock Fast Spatial to ζ=0.6, k=800 while keeping state layers strictly at ζ=1.0.",
        body: [
          "FAB menu blooms and Split Button chevron turns run on Expressive Fast Spatial (380ms linear() spring) for tactile personality.",
          "All background fills and opacity transitions stay on Effects Fast (150ms) so hover washes never flash.",
        ],
        checklist: [
          "Collapse spatial motion under prefers-reduced-motion",
          "Verify 3× slow-motion physics racetrack",
        ],
      },
      {
        id: "n3" as NoteId,
        tag: "release",
        tagLabel: "Release",
        time: "Yesterday",
        title: "Q4 Cross-Platform Token Sync",
        preview: "Align Compose 1.5, Flutter, and Web CSS tokens with the organic shape set.",
        body: [
          "Sync 8-scallop Cookie, 4-leaf Clover, and 12-petal Flower containers across avatars, media art, and empty states.",
        ],
        checklist: [
          "Export tokens.css and JSON token bundles",
          "Validate bilingual Latin + CJK Roboto Flex weights",
        ],
      },
      {
        id: "n4" as NoteId,
        tag: "design",
        tagLabel: "Design Spec",
        time: "Tue",
        title: "Floating Pill Toolbar Ergonomics",
        preview: "Dock 4 high-frequency actions beside the primary FAB instead of full-width bars.",
        body: [
          "Active actions expand with a pill label while inactive peers remain crisp rounded icons to keep the reading pane airy.",
        ],
        checklist: ["Check focus-visible outline clarity on dark surfaces"],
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
  const [seed, setSeed] = React.useState<M3SeedId>("sage");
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
      data-m3-seed={seed}
      style={{
        backgroundColor: "var(--m3-surface)",
        color: "var(--m3-on-surface)",
        fontFamily: "var(--m3-font-body)",
      }}
      className="min-h-full transition-colors duration-200"
    >
      <div className="flex min-h-[680px] flex-col md:flex-row">
        {/* Authentic 80px M3 Navigation Rail (desktop) / Compact Capsule Bar (mobile) */}
        <aside
          style={{
            backgroundColor: "var(--m3-surface-container-low)",
            borderColor: "var(--m3-outline-variant)",
          }}
          className="flex shrink-0 flex-row items-center justify-between gap-2 border-b px-3 py-2.5 md:w-[88px] md:flex-col md:justify-start md:gap-5 md:border-r md:border-b-0 md:px-2 md:py-5"
        >
          <div className="flex items-center gap-2 md:flex-col md:gap-4">
            <M3PrismMark className="h-7 w-7" />

            {/* Expandable Expressive FAB Menu trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setFabOpen((v) => !v)}
                aria-expanded={fabOpen}
                aria-label="Create new"
                style={{
                  backgroundColor: fabOpen ? "var(--m3-primary)" : "var(--m3-primary-container)",
                  color: fabOpen ? "var(--m3-on-primary)" : "var(--m3-on-primary-container)",
                  boxShadow: "var(--m3-elev-2)",
                  borderRadius: fabOpen ? "9999px" : "16px",
                }}
                className="m3-state-layer inline-flex h-11 w-11 items-center justify-center md:h-14 md:w-14"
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
                      className="m3-fab-item-in inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap hover:brightness-95"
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
                  className="flex flex-col items-center gap-1 rounded-[14px] px-1.5 py-1"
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

        {/* Adaptive Two-Pane Tonal Workspace */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Search Pill Bar + Live Seed Switcher */}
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
                  className="text-[var(--m3-on-surface-variant)]"
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <M3SeedSwitcher value={seed} onChange={setSeed} locale={locale} compact />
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
                  className="m3-state-layer inline-flex h-8 items-center gap-1.5 rounded-[10px] border px-3 text-xs font-medium"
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
            {/* Master Tonal List */}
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
                    className="m3-state-layer flex w-full flex-col gap-1.5 rounded-[22px] p-4 text-left"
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

            {/* Detail Reading & Editing Surface + Docked Floating Toolbar */}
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
                    color="var(--m3-on-primary-container)"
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
                          className="flex w-full items-center gap-3 rounded-[14px] px-2.5 py-2 text-left text-[13.5px] transition-colors hover:bg-[var(--m3-state-hover)]"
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

              {/* Docked M3 Expressive Floating Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <M3FloatingToolbar
                  vibrant
                  activeId={toolbarAction}
                  onSelect={(id) => {
                    setToolbarAction(id);
                    setStatusToast(
                      locale === "zh" ? `工具栏切换至 ${id}` : `Toolbar active: ${id}`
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
