import * as React from "react";
import {
  ArrowRight,
  Compass,
  Edit3,
  Heart,
  Image as ImageIcon,
  Layers,
  Mic,
  Palette,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  M3Button,
  M3ExpressiveShape,
  M3FloatingToolbar,
  M3Icon,
  M3PrismMark,
  M3SplitButton,
  type M3Locale,
  type M3ShapeKind,
} from "../primitives";

const COPY = {
  zh: {
    brand: "Prism Studio",
    nav: ["概览", "创作空间", "灵感库", "定价"],
    headerCta: "免费开始",
    badge: "全新发布 · 个人与团队创意套件",
    headline: "让每一个灵感，自然生长为作品。",
    subhead:
      "将随手笔记、视觉情绪板、语音备忘与团队排期融于一处。柔和清透的画布层级，让你全神贯注于内容本身。",
    ctaPrimary: "创建工作区",
    ctaSecondary: "浏览模板库",
    heroHint: "点击中央徽章切换创作模式",
    modeLabels: ["灵感笔记", "视觉画板", "声音日志", "日程排期", "隐私归档"],
    splitItems: [
      { id: "blank", label: "新建空白画布", hint: "Cmd+N" },
      { id: "import", label: "从本地文档导入", hint: "MD / PDF" },
      { id: "team", label: "邀请团队成员协作", hint: "Team" },
    ],
    bentoHeading: "为深度创作而生的三项核心体验",
    bento: [
      {
        tag: "01 · 专注画布",
        title: "柔和分层，远离视觉喧嚣",
        body: "从阅读区到侧边归档，每一层信息都以温润的色调自然区隔，长时间写作与整理依然轻松舒适。",
        metric: "全平台实时同步",
      },
      {
        tag: "02 · 灵动收藏",
        title: "图文、音频与清单自由组合",
        body: "无论是旅途拍下的胶片照片、一段语音闪念还是项目里程碑，都能以卡片形式随手拼接成册。",
        metric: "支持 20+ 媒体格式",
      },
      {
        tag: "03 · 即时协作",
        title: "轻盈批注，零延迟共创",
        body: "邀请伙伴加入同一本策划册，离线编辑内容在恢复网络后自动合并，绝不丢失任何修改记录。",
        metric: "离线可用 · 自动合并",
      },
    ],
    spotlightEyebrow: "快捷创作栏",
    spotlightTitle: "随手记录，始终停留在手边",
    spotlightBody:
      "无论正在阅读长文还是整理相册，悬浮快捷栏都能一键呼出文字、图片、语音与收藏工具，不打断你的创作心流。",
    accentModeLabel: "高亮主题风格",
    subtleModeLabel: "柔和经典风格",
    toastPrefix: "已启动：",
  },
  en: {
    brand: "Prism Studio",
    nav: ["Overview", "Workspace", "Templates", "Pricing"],
    headerCta: "Get started",
    badge: "New Release · Personal & Team Creative Suite",
    headline: "Give every idea a calm place to grow.",
    subhead:
      "Bring daily notes, moodboards, voice memos, and team milestones together in one warm, uncluttered studio designed for deep focus.",
    ctaPrimary: "Create workspace",
    ctaSecondary: "Browse templates",
    heroHint: "Tap the centerpiece badge to cycle studio modes",
    modeLabels: ["Notes", "Boards", "Voice", "Schedule", "Archive"],
    splitItems: [
      { id: "blank", label: "New blank canvas", hint: "Cmd+N" },
      { id: "import", label: "Import local docs", hint: "MD / PDF" },
      { id: "team", label: "Invite your team", hint: "Team" },
    ],
    bentoHeading: "Three craft pillars for everyday creation",
    bento: [
      {
        tag: "01 · Calm Canvas",
        title: "Gentle hierarchy that protects focus",
        body: "Reading sheets, active lists, and side panels separate naturally with soft tonal depth so long writing sessions feel effortless.",
        metric: "Real-time cloud sync",
      },
      {
        tag: "02 · Living Collections",
        title: "Mix notes, galleries, and voice clips",
        body: "Combine travel snapshots, audio memos, and project checklists into shareable collections that stay organized automatically.",
        metric: "20+ rich media types",
      },
      {
        tag: "03 · Effortless Co-Editing",
        title: "Collaborate smoothly, even offline",
        body: "Share a notebook with collaborators in one tap. Offline drafts reconcile cleanly the moment you reconnect.",
        metric: "Offline-first merge",
      },
    ],
    spotlightEyebrow: "Quick Capture Dock",
    spotlightTitle: "Your favorite tools, always within reach",
    spotlightBody:
      "Switch smoothly between writing, media upload, voice capture, and bookmarks without covering your page or breaking creative flow.",
    accentModeLabel: "Accent Dock Style",
    subtleModeLabel: "Neutral Dock Style",
    toastPrefix: "Opened: ",
  },
} as const;

const HERO_SHAPES: M3ShapeKind[] = ["cookie-8", "clover-4", "flower-12", "squircle", "pill"];

export default function Material3LandingExample({ locale = "zh" }: { locale?: M3Locale }) {
  const t = COPY[locale];
  const [activeNav, setActiveNav] = React.useState(0);
  const [shapeIdx, setShapeIdx] = React.useState(0);
  const [toolbarId, setToolbarId] = React.useState("edit");
  const [vibrant, setVibrant] = React.useState(true);
  const [actionMsg, setActionMsg] = React.useState("");

  const currentShape = HERO_SHAPES[shapeIdx];
  const currentModeLabel = t.modeLabels[shapeIdx];

  return (
    <div
      style={{
        backgroundColor: "var(--m3-surface)",
        color: "var(--m3-on-surface)",
        fontFamily: "var(--m3-font-body)",
      }}
      className="min-h-full transition-colors duration-200"
    >
      {/* Top App Bar */}
      <header
        style={{
          backgroundColor: "var(--m3-surface-container-low)",
          borderColor: "var(--m3-outline-variant)",
        }}
        className="sticky top-0 z-20 border-b px-4 py-3 sm:px-8"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <M3PrismMark className="h-7 w-7" />
            <span
              style={{ fontFamily: "var(--m3-font-display)" }}
              className="text-base font-semibold tracking-[-0.015em]"
            >
              {t.brand}
            </span>
          </div>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {t.nav.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveNav(idx)}
                style={{
                  backgroundColor:
                    idx === activeNav ? "var(--m3-secondary-container)" : "transparent",
                  color:
                    idx === activeNav
                      ? "var(--m3-on-secondary-container)"
                      : "var(--m3-on-surface-variant)",
                }}
                className="m3-state-layer m3-focus rounded-full px-3.5 py-1.5 text-xs font-medium hover:bg-[var(--m3-state-hover)]"
              >
                {label}
              </button>
            ))}
          </nav>

          <M3Button
            variant="filled"
            size="sm"
            onClick={() => setActionMsg(`${t.toastPrefix}${t.headerCta}`)}
          >
            {t.headerCta}
          </M3Button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-12 px-4 py-8 sm:px-8 sm:py-12">
        {/* Hero Container */}
        <section
          style={{ backgroundColor: "var(--m3-surface-container-low)" }}
          className="relative overflow-hidden rounded-[32px] p-6 sm:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_0.9fr]">
            <div className="min-w-0 space-y-5">
              <div
                style={{
                  backgroundColor: "var(--m3-tertiary-container)",
                  color: "var(--m3-on-tertiary-container)",
                }}
                className="inline-flex max-w-full items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium"
              >
                <M3Icon icon={Sparkles} size="xs" />
                <span className="truncate">{t.badge}</span>
              </div>

              <h1
                style={{ fontFamily: "var(--m3-font-display)" }}
                className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-5xl lg:text-[56px]"
              >
                {t.headline}
              </h1>

              <p className="max-w-[52ch] text-[15px] leading-relaxed text-[var(--m3-on-surface-variant)] sm:text-base">
                {t.subhead}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <M3SplitButton
                  label={t.ctaPrimary}
                  icon={<M3Icon icon={Compass} size="sm" />}
                  variant="filled"
                  menuItems={[...t.splitItems]}
                  onPrimaryClick={() => setActionMsg(`${t.toastPrefix}${t.ctaPrimary}`)}
                  onSelectMenu={(id) => {
                    const picked = t.splitItems.find((item) => item.id === id);
                    setActionMsg(`${t.toastPrefix}${picked?.label ?? id}`);
                  }}
                />
                <M3Button
                  variant="tonal"
                  onClick={() => setShapeIdx((i) => (i + 1) % HERO_SHAPES.length)}
                >
                  <span>{t.ctaSecondary}</span>
                  <M3Icon icon={ArrowRight} size="sm" />
                </M3Button>
              </div>

              {actionMsg ? (
                <div
                  style={{
                    backgroundColor: "var(--m3-secondary-container)",
                    color: "var(--m3-on-secondary-container)",
                  }}
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                >
                  {actionMsg}
                </div>
              ) : null}
            </div>

            {/* Interactive Studio Mode Cluster */}
            <div
              style={{ backgroundColor: "var(--m3-surface-container-high)" }}
              className="flex flex-col items-center justify-center gap-4 rounded-[28px] p-6"
            >
              <div className="relative flex items-center justify-center py-2">
                <M3ExpressiveShape
                  shape="clover-4"
                  size={68}
                  fill="var(--m3-tertiary-container)"
                  color="var(--m3-on-tertiary-container)"
                  className="-mr-4 -mt-16"
                >
                  <M3Icon icon={Palette} size="md" />
                </M3ExpressiveShape>

                <button
                  type="button"
                  onClick={() => setShapeIdx((i) => (i + 1) % HERO_SHAPES.length)}
                  className="m3-focus rounded-full transition-transform hover:scale-[1.03] active:scale-95"
                  aria-label={t.heroHint}
                >
                  <M3ExpressiveShape
                    shape={currentShape}
                    size={156}
                    fill="var(--m3-primary-container)"
                    color="var(--m3-on-primary-container-vibrant)"
                  >
                    <div className="flex flex-col items-center gap-1">
                      <M3Icon icon={Wand2} size="lg" />
                      <span
                        style={{ fontFamily: "var(--m3-font-display)" }}
                        className="text-xs font-semibold tracking-wide"
                      >
                        {currentModeLabel}
                      </span>
                    </div>
                  </M3ExpressiveShape>
                </button>

                <M3ExpressiveShape
                  shape="flower-12"
                  size={64}
                  spin
                  fill="var(--m3-secondary-container)"
                  color="var(--m3-on-secondary-container)"
                  className="-ml-4 mt-20"
                >
                  <M3Icon icon={Layers} size="sm" />
                </M3ExpressiveShape>
              </div>

              <p className="text-center text-xs text-[var(--m3-on-surface-variant)]">
                {t.heroHint}
              </p>
            </div>
          </div>
        </section>

        {/* 3-Card Tonal Bento Grid */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              style={{ fontFamily: "var(--m3-font-display)" }}
              className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl"
            >
              {t.bentoHeading}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {t.bento.map((card, i) => {
              const cardBg =
                i === 0
                  ? "var(--m3-surface-container-low)"
                  : i === 1
                    ? "var(--m3-surface-container)"
                    : "var(--m3-surface-container-high)";
              const shape: M3ShapeKind = i === 0 ? "squircle" : i === 1 ? "cookie-8" : "clover-4";
              const badgeFill =
                i === 0
                  ? "var(--m3-primary-container)"
                  : i === 1
                    ? "var(--m3-tertiary-container)"
                    : "var(--m3-secondary-container)";
              const badgeFg =
                i === 0
                  ? "var(--m3-on-primary-container-vibrant)"
                  : i === 1
                    ? "var(--m3-on-tertiary-container)"
                    : "var(--m3-on-secondary-container)";

              return (
                <article
                  key={card.tag}
                  style={{ backgroundColor: cardBg }}
                  className="flex min-w-0 flex-col justify-between gap-5 rounded-[28px] p-6 transition-colors duration-200"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ fontFamily: "var(--m3-font-mono)", color: "var(--m3-primary)" }}
                        className="text-[11px] font-medium"
                      >
                        {card.tag}
                      </span>
                      <M3ExpressiveShape shape={shape} size={42} fill={badgeFill} color={badgeFg}>
                        <span className="text-xs font-bold">{i + 1}</span>
                      </M3ExpressiveShape>
                    </div>
                    <h3
                      style={{ fontFamily: "var(--m3-font-display)" }}
                      className="text-lg font-semibold leading-snug"
                    >
                      {card.title}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-[var(--m3-on-surface-variant)]">
                      {card.body}
                    </p>
                  </div>

                  <div
                    style={{
                      backgroundColor: "var(--m3-surface-container-lowest)",
                    }}
                    className="inline-flex self-start rounded-full px-3 py-1 text-[11px] font-medium text-[var(--m3-on-surface)]"
                  >
                    {card.metric}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Quick Capture Dock Spotlight */}
        <section
          style={{ backgroundColor: "var(--m3-surface-container)" }}
          className="flex flex-col items-start justify-between gap-6 rounded-[28px] p-6 sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="min-w-0 max-w-xl space-y-2">
            <div
              style={{ fontFamily: "var(--m3-font-mono)", color: "var(--m3-primary)" }}
              className="text-[11px] font-medium uppercase tracking-wider"
            >
              {t.spotlightEyebrow}
            </div>
            <h2
              style={{ fontFamily: "var(--m3-font-display)" }}
              className="text-xl font-semibold sm:text-2xl"
            >
              {t.spotlightTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--m3-on-surface-variant)]">
              {t.spotlightBody}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <M3Button variant="outlined" size="sm" onClick={() => setVibrant((v) => !v)}>
              {vibrant ? t.accentModeLabel : t.subtleModeLabel}
            </M3Button>
            <M3FloatingToolbar
              vibrant={vibrant}
              activeId={toolbarId}
              onSelect={setToolbarId}
              fabLabel="New"
              onFabClick={() =>
                setActionMsg(`${t.toastPrefix}${locale === "zh" ? "快速新建笔记" : "Quick note"}`)
              }
              items={[
                { id: "edit", label: locale === "zh" ? "撰写" : "Write", icon: Edit3 },
                { id: "image", label: locale === "zh" ? "图库" : "Gallery", icon: ImageIcon },
                { id: "voice", label: locale === "zh" ? "语音" : "Voice", icon: Mic },
                { id: "like", label: locale === "zh" ? "收藏" : "Favorite", icon: Heart },
              ]}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
