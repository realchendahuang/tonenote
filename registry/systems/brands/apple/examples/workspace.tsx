import {
  BookOpen,
  Camera,
  ChevronDown,
  Heart,
  Layers,
  LayoutGrid,
  Menu,
  PenTool,
  Rocket,
  Search,
  Send,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";
import {
  AppleApertureMark,
  AppleGetButton,
  AppleIcon,
  AppleSquircleGlyph,
  type AppleSquircleKind,
} from "../primitives";

type Locale = "zh" | "en";
type NavId = "today" | "games" | "apps" | "photo" | "productivity" | "design" | "dev" | "health";

type AppEntry = {
  id: string;
  category: NavId;
  glyph: AppleSquircleKind;
  en: { name: string; subtitle: string; badge?: string };
  zh: { name: string; subtitle: string; badge?: string };
};

const RANKED_LEFT: AppEntry[] = [
  {
    id: "l1",
    category: "photo",
    glyph: "optics-lens",
    en: { name: "Lumen RAW Studio", subtitle: "Pro camera & optical LUT grading" },
    zh: { name: "流光 RAW 相机", subtitle: "专业摄影与光学色彩校准" },
  },
  {
    id: "l2",
    category: "productivity",
    glyph: "folio-notes",
    en: { name: "Folio Notes", subtitle: "Structured outlines & fast capture" },
    zh: { name: "简笺 Folio", subtitle: "清晰大纲与闪电记录" },
  },
  {
    id: "l3",
    category: "design",
    glyph: "liquid-glass",
    en: { name: "Prism Vector", subtitle: "Concentric UI & icon authoring" },
    zh: { name: "棱镜矢量", subtitle: "同心圆角界面与图标设计" },
  },
  {
    id: "l4",
    category: "health",
    glyph: "focus-shield",
    en: { name: "Cadence Sleep", subtitle: "Mindful routines & gentle acoustics" },
    zh: { name: "节律好眠", subtitle: "专注呼吸与夜间声景" },
  },
];

const RANKED_RIGHT: AppEntry[] = [
  {
    id: "r1",
    category: "dev",
    glyph: "intelligence-ring",
    en: { name: "Relay Prompt Lab", subtitle: "On-device coding & spec assistant" },
    zh: { name: "星轨 AI 助手", subtitle: "端侧文档梳理与效率协作" },
  },
  {
    id: "r2",
    category: "apps",
    glyph: "spatial-audio",
    en: { name: "Sonata Spatial", subtitle: "Lossless studio playback & EQ" },
    zh: { name: "鸣潮空间音频", subtitle: "无损母带播放与声场调节" },
  },
  {
    id: "r3",
    category: "games",
    glyph: "optics-lens",
    en: { name: "Horizon Drift", subtitle: "Atmospheric coastal puzzle journey" },
    zh: { name: "地平线漫游", subtitle: "极简光影与海岸解谜" },
  },
  {
    id: "r4",
    category: "productivity",
    glyph: "folio-notes",
    en: { name: "Daymark Calendar", subtitle: "Timeline blocks & shared agendas" },
    zh: { name: "日标日程", subtitle: "时间块规划与团队同步" },
  },
];

const COPY = {
  en: {
    storeTitle: "App Store",
    deviceScope: "iPhone",
    searchPlaceholder: "Search",
    categoriesHeading: "Categories",
    nav: [
      { id: "today" as NavId, label: "Today", icon: BookOpen, primary: true, filled: false },
      { id: "games" as NavId, label: "Games", icon: Rocket, primary: true, filled: true },
      { id: "apps" as NavId, label: "Apps", icon: Layers, primary: true, filled: true },
      { id: "photo" as NavId, label: "Photo & Video", icon: Camera, primary: false, filled: false },
      {
        id: "productivity" as NavId,
        label: "Productivity",
        icon: Send,
        primary: false,
        filled: true,
      },
      {
        id: "design" as NavId,
        label: "Graphics & Design",
        icon: PenTool,
        primary: false,
        filled: false,
      },
      {
        id: "dev" as NavId,
        label: "Developer Tools",
        icon: Terminal,
        primary: false,
        filled: false,
      },
      {
        id: "health" as NavId,
        label: "Health & Fitness",
        icon: Heart,
        primary: false,
        filled: true,
      },
    ],
    storyOne: {
      eyebrow: "EDITORS' PICK",
      title: "Crafting optical calm without heavy chrome",
      subtitle: "How modern creative apps balance full-bleed visuals with crisp typography.",
      appId: "story-1",
      appName: "Lumen RAW Studio",
      appDesc: "Optical grading, LUTs, and studio color workflows",
    },
    storyTwo: {
      badge: "2.4",
      eyebrow: "APP OF THE DAY",
      title: "Clear answers for every busy morning",
      subtitle: "Turn scattered notes and schedules into one calm plan.",
      appId: "story-2",
      appName: "Relay Prompt Lab",
      appDesc: "Writing, summaries, and local context helper",
    },
    shelfSectionTitle: "Featured Apps & Tools",
    shelfLeftEyebrow: "CURATED CHART",
    shelfLeftTitle: "Top Creative Apps",
    shelfRightEyebrow: "CURATED CHART",
    shelfRightTitle: "Top Productivity Apps",
    btnGet: "View",
    btnOpen: "Open",
    emptySearch: "No matching apps for this filter.",
  },
  zh: {
    storeTitle: "App Store",
    deviceScope: "iPhone 专区",
    searchPlaceholder: "搜索",
    categoriesHeading: "类别",
    nav: [
      { id: "today" as NavId, label: "Today", icon: BookOpen, primary: true, filled: false },
      { id: "games" as NavId, label: "游戏", icon: Rocket, primary: true, filled: true },
      { id: "apps" as NavId, label: "App", icon: Layers, primary: true, filled: true },
      { id: "photo" as NavId, label: "摄影与录像", icon: Camera, primary: false, filled: false },
      { id: "productivity" as NavId, label: "效率", icon: Send, primary: false, filled: true },
      { id: "design" as NavId, label: "图形与设计", icon: PenTool, primary: false, filled: false },
      { id: "dev" as NavId, label: "开发者工具", icon: Terminal, primary: false, filled: false },
      { id: "health" as NavId, label: "健康健美", icon: Heart, primary: false, filled: true },
    ],
    storyOne: {
      eyebrow: "编辑挚爱 APP",
      title: "创作工具，如何克制地呈现光学纵深",
      subtitle: "探索现代创意应用如何让画面成为主角，呈现克制优雅的视觉层次。",
      appId: "story-1",
      appName: "流光 RAW 相机",
      appDesc: "专业摄影、光学滤镜与色彩工作流",
    },
    storyTwo: {
      badge: "2.4",
      eyebrow: "编辑最爱",
      title: "小事不纠结，专注即刻开始",
      subtitle: "把零散日程与灵感，整理成一目了然的每日清单。",
      appId: "story-2",
      appName: "星轨 AI 助手",
      appDesc: "问答、摘要、大纲整理与端侧协作",
    },
    shelfSectionTitle: "瞩目 App 与工具",
    shelfLeftEyebrow: "编辑呈现",
    shelfLeftTitle: "本周热门创意 App",
    shelfRightEyebrow: "编辑呈现",
    shelfRightTitle: "本周热门效率 App",
    btnGet: "查看",
    btnOpen: "打开",
    emptySearch: "当前筛选条件下暂无匹配的 App。",
  },
} as const;

export function AppleWorkspaceExample({ locale = "en" }: { locale?: Locale }) {
  const t = COPY[locale];
  const [activeNav, setActiveNav] = React.useState<NavId>("today");
  const [query, setQuery] = React.useState("");
  const [openedIds, setOpenedIds] = React.useState<Record<string, boolean>>({});
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const toggleOpened = (id: string) => {
    setOpenedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeNavMeta = t.nav.find((n) => n.id === activeNav) ?? t.nav[0];
  const q = query.trim().toLowerCase();

  const filterList = (list: AppEntry[]) =>
    list.filter((item) => {
      const matchesCat =
        activeNav === "today" || activeNav === "apps" || item.category === activeNav;
      const text = item[locale];
      const matchesQ =
        !q || text.name.toLowerCase().includes(q) || text.subtitle.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });

  const leftList = filterList(RANKED_LEFT);
  const rightList = filterList(RANKED_RIGHT);

  const primaryItems = t.nav.filter((n) => n.primary);
  const categoryItems = t.nav.filter((n) => !n.primary);

  const sidebarBody = (
    <div className="flex h-full flex-col gap-4">
      {/* App Store Header (Grounded in apps.apple.com/cn/iphone/today — zero fake traffic lights) */}
      <div className="flex items-center justify-between px-2 pt-1">
        <div className="flex items-center gap-2 text-[var(--apple-ink)]">
          <AppleApertureMark className="h-4.5 w-4.5" />
          <span
            style={{ fontFamily: "var(--apple-font-display)" }}
            className="text-[15px] font-semibold tracking-tight"
          >
            {t.storeTitle}
          </span>
          <span
            style={{ color: "var(--apple-ink-secondary)" }}
            className="inline-flex items-center gap-0.5 text-[13px] font-medium"
          >
            <span>{t.deviceScope}</span>
            <AppleIcon icon={ChevronDown} size="xs" />
          </span>
        </div>
      </div>

      {/* Crisp Bordered Search Input (Measured from apps.apple.com) */}
      <div
        style={{
          backgroundColor: "var(--apple-store-search-bg)",
          borderColor: "var(--apple-store-search-border)",
        }}
        className="flex items-center gap-2 rounded-[8px] border px-2.5 py-1.5 text-[13px] focus-within:border-[var(--apple-blue)]"
      >
        <AppleIcon icon={Search} size="xs" className="text-[var(--apple-ink-tertiary)]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="min-w-0 flex-1 bg-transparent text-[13px] placeholder:text-[var(--apple-ink-tertiary)] focus:outline-none"
        />
      </div>

      {/* Primary Section (Today / Games / Apps) */}
      <nav className="space-y-0.5 text-[14px]">
        {primaryItems.map((item) => {
          const active = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveNav(item.id);
                setMobileMenuOpen(false);
              }}
              style={{
                backgroundColor: active ? "var(--apple-store-nav-selected)" : "transparent",
                color: "var(--apple-ink)",
              }}
              className="flex w-full items-center gap-2.5 rounded-[10px] px-2.5 py-1.5 text-left font-medium transition-colors duration-150 hover:bg-[var(--apple-hover-fill)]"
            >
              <AppleIcon
                icon={item.icon}
                size="sm"
                filled={item.filled}
                strokeWidth={item.filled ? undefined : 2}
                className="text-[var(--apple-blue)]"
              />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Categories Section (Solid System Blue SF Symbols + Calm Neutral Selection) */}
      <div className="space-y-1">
        <div
          style={{ color: "var(--apple-ink-tertiary)" }}
          className="px-2.5 text-[11px] font-semibold"
        >
          {t.categoriesHeading}
        </div>
        <nav className="space-y-0.5 text-[13.5px]">
          <button
            type="button"
            onClick={() => {
              setActiveNav("apps");
              setMobileMenuOpen(false);
            }}
            className="flex w-full items-center gap-2.5 rounded-[10px] px-2.5 py-1.5 text-left font-medium text-[var(--apple-ink)] transition-colors duration-150 hover:bg-[var(--apple-hover-fill)]"
          >
            <AppleIcon icon={LayoutGrid} size="sm" filled className="text-[var(--apple-blue)]" />
            <span className="truncate">{t.categoriesHeading}</span>
          </button>
          {categoryItems.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  setMobileMenuOpen(false);
                }}
                style={{
                  backgroundColor: active ? "var(--apple-store-nav-selected)" : "transparent",
                  color: "var(--apple-ink)",
                }}
                className="flex w-full items-center gap-2.5 rounded-[10px] px-2.5 py-1.5 text-left font-medium transition-colors duration-150 hover:bg-[var(--apple-hover-fill)]"
              >
                <AppleIcon
                  icon={item.icon}
                  size="sm"
                  filled={item.filled}
                  strokeWidth={item.filled ? undefined : 2}
                  className="text-[var(--apple-blue)]"
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );

  return (
    <div
      style={{
        backgroundColor: "var(--apple-store-bg)",
        color: "var(--apple-ink)",
        fontFamily: "var(--apple-font-text)",
      }}
      className="flex min-h-full flex-col md:flex-row"
    >
      {/* Desktop 260px Flat Calm Sidebar (Exact apps.apple.com/cn/iphone/today geometry) */}
      <aside
        style={{
          backgroundColor: "var(--apple-store-sidebar)",
          borderColor: "var(--apple-store-keyline)",
        }}
        className="hidden w-[260px] shrink-0 border-r p-3.5 md:block"
      >
        {sidebarBody}
      </aside>

      {/* Mobile Compact App Store Header + Collapsible Sidebar */}
      <div
        style={{
          backgroundColor: "var(--apple-store-sidebar)",
          borderColor: "var(--apple-store-keyline)",
        }}
        className="border-b px-4 py-2.5 md:hidden"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AppleApertureMark className="h-4.5 w-4.5" />
            <span className="text-sm font-semibold">{t.storeTitle}</span>
            <span style={{ color: "var(--apple-ink-secondary)" }} className="text-xs">
              {t.deviceScope}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle App Store sidebar"
            className="rounded-[8px] p-1.5 hover:bg-[var(--apple-hover-fill)]"
          >
            <AppleIcon icon={mobileMenuOpen ? X : Menu} size="sm" />
          </button>
        </div>

        <div className="apple-disclosure-panel" data-open={mobileMenuOpen}>
          <div className="overflow-hidden">
            <div className="pt-3">{sidebarBody}</div>
          </div>
        </div>
      </div>

      {/* Main Editorial Today Canvas */}
      <main className="min-w-0 flex-1 px-4 py-6 pb-20 sm:px-8 sm:py-7">
        <div className="mx-auto max-w-5xl space-y-8">
          {/* Page Large Title (26px / 700 / -0.5px measured on apps.apple.com) */}
          <h1
            style={{ fontFamily: "var(--apple-font-display)", letterSpacing: "-0.02em" }}
            className="text-[26px] font-bold leading-[32px]"
          >
            {activeNavMeta.label}
          </h1>

          {/* Asymmetric 2-Card Editorial Story Hero (1.62fr / 1fr — apps.apple.com/cn/iphone/today) */}
          {activeNav === "today" && !q ? (
            <section className="grid gap-5 lg:grid-cols-[1.62fr_1fr]">
              {/* Left Wide Editorial Card */}
              <article
                style={{
                  background:
                    "radial-gradient(circle at 72% 30%, #fef08a 0%, transparent 40%), radial-gradient(circle at 26% 24%, #38bdf8 0%, transparent 45%), linear-gradient(160deg, #334155 0%, #9a3412 52%, #431407 100%)",
                  boxShadow: "0 14px 36px -16px rgba(0, 0, 0, 0.35)",
                }}
                className="relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[20px] text-white sm:min-h-[388px]"
              >
                {/* Sculpted coastal horizon waves */}
                <svg
                  viewBox="0 0 800 400"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                  aria-hidden="true"
                >
                  <path
                    d="M0 245 Q 190 165 410 225 T 800 185 L 800 400 L 0 400 Z"
                    fill="#ea580c"
                    opacity="0.45"
                  />
                  <path
                    d="M0 295 Q 240 235 520 285 T 800 250 L 800 400 L 0 400 Z"
                    fill="#7c2d12"
                    opacity="0.65"
                  />
                </svg>

                {/* Exact apps.apple.com Bottom Optical Protection Blur Layer */}
                <div className="apple-protection-layer pointer-events-none absolute inset-x-0 bottom-0 h-[56%]" />

                <div className="relative z-10 space-y-4 p-5 sm:p-6">
                  <div className="space-y-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-white/80">
                      {t.storyOne.eyebrow}
                    </div>
                    <h2
                      style={{ fontFamily: "var(--apple-font-display)" }}
                      className="text-xl font-bold leading-snug tracking-tight sm:text-[26px]"
                    >
                      {t.storyOne.title}
                    </h2>
                    <p className="text-xs text-white/80 sm:text-[13.5px]">{t.storyOne.subtitle}</p>
                  </div>

                  {/* Embedded App Lockup + Translucent Glass "View/Get" Pill */}
                  <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-3.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <AppleSquircleGlyph kind="optics-lens" className="h-10 w-10" />
                      <div className="min-w-0">
                        <div className="truncate text-[13.5px] font-semibold">
                          {t.storyOne.appName}
                        </div>
                        <div className="truncate text-[11.5px] text-white/75">
                          {t.storyOne.appDesc}
                        </div>
                      </div>
                    </div>
                    <AppleGetButton
                      variant="translucent"
                      onClick={() => toggleOpened(t.storyOne.appId)}
                    >
                      {openedIds[t.storyOne.appId] ? t.btnOpen : t.btnGet}
                    </AppleGetButton>
                  </div>
                </div>
              </article>

              {/* Right Tall Portrait Feature Card */}
              <article
                style={{
                  background:
                    "radial-gradient(circle at 22% 18%, #60a5fa 0%, transparent 45%), linear-gradient(155deg, #1d4ed8 0%, #2563eb 52%, #60a5fa 100%)",
                  boxShadow: "0 14px 36px -16px rgba(0, 0, 0, 0.28)",
                }}
                className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[20px] text-white sm:min-h-[388px]"
              >
                <div className="relative z-10 p-4">
                  <span
                    style={{ fontFamily: "var(--apple-font-mono)" }}
                    className="inline-flex rounded-[6px] bg-black/22 px-2 py-0.5 text-[11px] font-medium backdrop-blur-sm"
                  >
                    {t.storyTwo.badge}
                  </span>
                </div>

                {/* Floating layered paper stack illustration */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-14 right-6 left-6 flex justify-center opacity-90"
                >
                  <div className="relative h-32 w-40">
                    <div
                      style={{ backgroundColor: "rgba(255, 255, 255, 0.85)" }}
                      className="absolute top-2 left-4 h-24 w-28 -rotate-6 rounded-[16px] shadow-lg"
                    />
                    <div
                      style={{ backgroundColor: "rgba(255, 255, 255, 0.95)" }}
                      className="absolute top-5 right-3 h-24 w-28 rotate-6 rounded-[16px] shadow-xl"
                    />
                    <div
                      style={{ backgroundColor: "rgba(255, 255, 255, 0.75)" }}
                      className="absolute top-12 right-5 left-5 h-16 rounded-[14px] backdrop-blur-md"
                    />
                  </div>
                </div>

                <div className="apple-protection-layer pointer-events-none absolute inset-x-0 bottom-0 h-[56%]" />

                <div className="relative z-10 space-y-4 p-5 sm:p-6">
                  <div className="space-y-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-white/85">
                      {t.storyTwo.eyebrow}
                    </div>
                    <h2
                      style={{ fontFamily: "var(--apple-font-display)" }}
                      className="text-xl font-bold leading-snug tracking-tight sm:text-[23px]"
                    >
                      {t.storyTwo.title}
                    </h2>
                    <p className="text-xs text-white/85">{t.storyTwo.subtitle}</p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-white/20 pt-3.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <AppleSquircleGlyph kind="intelligence-ring" className="h-10 w-10" />
                      <div className="min-w-0">
                        <div className="truncate text-[13.5px] font-semibold">
                          {t.storyTwo.appName}
                        </div>
                        <div className="truncate text-[11.5px] text-white/80">
                          {t.storyTwo.appDesc}
                        </div>
                      </div>
                    </div>
                    <AppleGetButton
                      variant="translucent"
                      onClick={() => toggleOpened(t.storyTwo.appId)}
                    >
                      {openedIds[t.storyTwo.appId] ? t.btnOpen : t.btnGet}
                    </AppleGetButton>
                  </div>
                </div>
              </article>
            </section>
          ) : null}

          {/* Dual-Column Opaque Ranked Shelves (Exact apps.apple.com --opaqueShelfBG + 0.5px keylines) */}
          <section className="space-y-3.5">
            <h2
              style={{ fontFamily: "var(--apple-font-display)" }}
              className="text-[17px] font-bold tracking-tight"
            >
              {t.shelfSectionTitle}
            </h2>

            {leftList.length === 0 && rightList.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--apple-store-shelf)",
                  borderColor: "var(--apple-store-keyline)",
                  color: "var(--apple-ink-secondary)",
                }}
                className="rounded-[20px] border p-8 text-center text-sm"
              >
                {t.emptySearch}
              </div>
            ) : (
              <div className="grid gap-5 lg:grid-cols-2">
                {[
                  {
                    eyebrow: t.shelfLeftEyebrow,
                    title: t.shelfLeftTitle,
                    items: leftList,
                  },
                  {
                    eyebrow: t.shelfRightEyebrow,
                    title: t.shelfRightTitle,
                    items: rightList,
                  },
                ]
                  .filter((col) => col.items.length > 0)
                  .map((col) => (
                    <div
                      key={col.title}
                      style={{
                        backgroundColor: "var(--apple-store-shelf)",
                        borderColor: "var(--apple-store-keyline)",
                        boxShadow: "0 4px 20px -10px rgba(0,0,0,0.08)",
                      }}
                      className="min-w-0 rounded-[20px] border p-5"
                    >
                      <div className="mb-3 space-y-0.5">
                        <div
                          style={{ color: "var(--apple-ink-secondary)" }}
                          className="text-[11px] font-semibold uppercase tracking-wide"
                        >
                          {col.eyebrow}
                        </div>
                        <h3
                          style={{ fontFamily: "var(--apple-font-display)" }}
                          className="text-xl font-bold tracking-tight"
                        >
                          {col.title}
                        </h3>
                      </div>

                      <div className="divide-y divide-[var(--apple-store-keyline)]">
                        {col.items.map((item) => {
                          const text = item[locale];
                          const opened = Boolean(openedIds[item.id]);
                          return (
                            <div
                              key={item.id}
                              className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <AppleSquircleGlyph kind={item.glyph} className="h-11 w-11" />
                                <div className="min-w-0">
                                  <div className="truncate text-[14px] font-semibold">
                                    {text.name}
                                  </div>
                                  <div
                                    style={{ color: "var(--apple-ink-secondary)" }}
                                    className="truncate text-[12px]"
                                  >
                                    {text.subtitle}
                                  </div>
                                </div>
                              </div>
                              <AppleGetButton
                                variant="tinted"
                                onClick={() => toggleOpened(item.id)}
                              >
                                {opened ? t.btnOpen : t.btnGet}
                              </AppleGetButton>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default AppleWorkspaceExample;
