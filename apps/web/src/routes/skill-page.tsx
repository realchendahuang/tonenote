import {
  ToneAccordion,
  type ToneAccordionItem,
} from "@registry/systems/brands/tone/modules/ui/accordion";
import { ToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  ToneCard,
  ToneCardContent,
  ToneCardHeader,
  ToneCardTitle,
} from "@registry/systems/brands/tone/modules/ui/card";
import { ToneCheckbox } from "@registry/systems/brands/tone/modules/ui/checkbox";
import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Check, Copy, Terminal } from "lucide-react";
import * as React from "react";
import { FrameSection, column } from "@/components/site/frame";
import {
  getStandaloneReviewPrompt,
  SKILL_FAQ_ITEMS,
  SKILL_FOR_ITEMS,
  SKILL_HABITS,
  SKILL_NOT_FOR_ITEMS,
  SKILL_P0_PRINCIPLES,
  SKILL_P1_PRINCIPLES,
  SKILL_PRINCIPLES_CHARTER,
  type SkillHabit,
} from "@/components/skill/skill-data";
import { type MakeoverMode, SkillMakeoverDemo } from "@/components/skill/skill-makeover-demo";
import { isChineseLocale } from "@/lib/i18n";
import {
  buildLocalizedHref,
  getLocalizedAiRoute,
  getLocalizedComponentsRoute,
  getLocalizedSystemRoute,
  getLocalizedSystemTopicRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const CANONICAL_SITE_ORIGIN = "https://tonenote.chendahuang.com";

type InstallTab = "cli" | "paste" | "browser";
type OutputPreviewTab = "review" | "audit" | "context";

function scrollToElement(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const instant =
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-tone-motion") === "instant";
  el.scrollIntoView({ behavior: reduced || instant ? "auto" : "smooth", block: "start" });
}

function resolveLocalizedInternalHref(
  href: string,
  locale: Parameters<typeof buildLocalizedHref>[1]
): string {
  const hashIdx = href.indexOf("#");
  const hash = hashIdx >= 0 ? href.slice(hashIdx) : "";
  const withoutHash = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
  const searchIdx = withoutHash.indexOf("?");
  const search = searchIdx >= 0 ? withoutHash.slice(searchIdx) : "";
  const pathname = searchIdx >= 0 ? withoutHash.slice(0, searchIdx) : withoutHash;
  return buildLocalizedHref(pathname, locale, search, hash);
}

export function SkillPage() {
  const { locale } = useGallery();
  const isZh = isChineseLocale(locale);

  const [installTab, setInstallTab] = React.useState<InstallTab>("cli");
  const [makeoverMode, setMakeoverMode] = React.useState<MakeoverMode>("raw");
  const [selectedHabitIdx, setSelectedHabitIdx] = React.useState<number>(0);
  const [outputTab, setOutputTab] = React.useState<OutputPreviewTab>("review");
  const [checkedFor, setCheckedFor] = React.useState<readonly string[]>([]);
  const [copiedHero, setCopiedHero] = React.useState(false);
  const [origin, setOrigin] = React.useState(CANONICAL_SITE_ORIGIN);

  const copyTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    document.title = isZh
      ? "12 条界面常识，52 项自动检查 ｜ Tone UI Skill"
      : "12 Craft Habits. 52 Auto Checks. — Tone UI Skill";
  }, [isZh]);

  React.useEffect(() => {
    const { hostname, protocol, origin: liveOrigin } = window.location;
    if (
      (protocol === "https:" || protocol === "http:") &&
      hostname !== "localhost" &&
      hostname !== "127.0.0.1" &&
      liveOrigin
    ) {
      setOrigin(liveOrigin);
    }
  }, []);

  React.useEffect(
    () => () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    },
    []
  );

  const installCmd = `curl -fsSL ${origin}/skill/install.sh | sh`;
  const reviewPrompt = getStandaloneReviewPrompt(locale, origin);
  const inspectorSnippet = `document.head.appendChild(Object.assign(document.createElement("script"),{src:"${origin}/packs/tone/tone-inspector.js"}))`;

  const activeInstallCode =
    installTab === "cli" ? installCmd : installTab === "paste" ? reviewPrompt : inspectorSnippet;

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText(activeInstallCode);
      setCopiedHero(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedHero(false), 1800);
    } catch {
      setCopiedHero(false);
    }
  };

  const toggleFor = (id: string, checked: boolean) => {
    setCheckedFor((prev) =>
      checked ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((item) => item !== id)
    );
  };

  const recommendedTab: InstallTab = React.useMemo(() => {
    if (checkedFor.includes("dark-breaks") || checkedFor.includes("context-bloat")) return "cli";
    if (checkedFor.includes("generic-ai") || checkedFor.includes("cant-say-why")) return "paste";
    return "cli";
  }, [checkedFor]);

  const activeHabit = SKILL_HABITS[selectedHabitIdx] ?? SKILL_HABITS[0]!;

  const toMobilePrincipleItem = (habit: SkillHabit): ToneAccordionItem => ({
    id: habit.id,
    title: (
      <span className="flex items-center gap-2.5">
        <span className="tone-tabular shrink-0 font-mono text-[12.5px] text-[var(--tone-ink-muted)]">
          {habit.code}
        </span>
        <span className="font-medium text-[var(--tone-ink)]">
          {isZh ? habit.zhName : habit.enName}
        </span>
      </span>
    ),
    content: (
      <div className="space-y-3 text-[14px] leading-[1.6]">
        <p className="text-[var(--tone-ink)]">{isZh ? habit.zhRule : habit.enRule}</p>
        <div className="grid grid-cols-1 gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3.5 sm:grid-cols-2">
          <div className="text-[var(--tone-ink-secondary)]">
            <span className="font-medium text-[var(--tone-danger-ink)]">
              {isZh ? "别这样：" : "Avoid: "}
            </span>
            {isZh ? habit.zhBad : habit.enBad}
          </div>
          <div className="text-[var(--tone-ink-secondary)]">
            <span className="font-medium text-[var(--tone-ink)]">
              {isZh ? "这样好：" : "Better: "}
            </span>
            {isZh ? habit.zhGood : habit.enGood}
          </div>
        </div>
        <div className="font-mono text-[12px] text-[var(--tone-ink-muted)]">
          {isZh ? habit.zhCheck : habit.enCheck}
        </div>
      </div>
    ),
  });

  const mobileP0AccordionItems: ToneAccordionItem[] =
    SKILL_P0_PRINCIPLES.map(toMobilePrincipleItem);
  const mobileP1AccordionItems: ToneAccordionItem[] =
    SKILL_P1_PRINCIPLES.map(toMobilePrincipleItem);

  const faqAccordionItems: ToneAccordionItem[] = SKILL_FAQ_ITEMS.map((item) => ({
    id: item.id,
    title: isZh ? item.zhQ : item.enQ,
    content: (
      <div className="space-y-2.5 text-[14.5px] leading-[1.65] text-[var(--tone-ink-secondary)]">
        <p>{isZh ? item.zhA : item.enA}</p>
        {item.link ? (
          <div>
            {item.link.href.startsWith("/") ? (
              <Link
                to={resolveLocalizedInternalHref(item.link.href, locale)}
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] font-medium text-[var(--tone-ink)] underline-offset-4 hover:underline"
              >
                <span>{isZh ? item.link.zhLabel : item.link.enLabel}</span>
                <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            ) : (
              <a
                href={item.link.href}
                target="_blank"
                rel="noreferrer"
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] font-medium text-[var(--tone-ink)] underline-offset-4 hover:underline"
              >
                <span>{isZh ? item.link.zhLabel : item.link.enLabel}</span>
                <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
          </div>
        ) : null}
      </div>
    ),
  }));

  const outputPreviewCopy =
    outputTab === "review"
      ? reviewPrompt
      : outputTab === "audit"
        ? `node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt\nnode ~/.agents/skills/tone-ui/scripts/tone.mjs verify http://localhost:3000 --motion`
        : `${origin}/r/tone/start.md`;

  return (
    <main className="tone-vt-main flex-1 bg-[var(--tone-bg)] text-[var(--tone-ink)]">
      {/* ── Band 1: Responsive Architectural Hero (12-col desktop -> stacked mobile) ── */}
      <section id="skill-setup" className="w-full scroll-mt-20">
        <div className={`${column} px-4 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20 lg:pt-16`}>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left 5 cols: Plain-language value prop + 3 steps + direct zero-email install */}
            <div className="min-w-0 space-y-6 lg:col-span-5">
              <div className="space-y-3">
                <h1 className="tone-display-heading text-[32px] leading-[1.12] font-semibold text-[var(--tone-ink)] sm:text-[42px] lg:text-[44px]">
                  {isZh ? (
                    <>
                      <span className="whitespace-nowrap">12 条界面常识，</span>
                      <br />
                      <span className="whitespace-nowrap">52 项自动检查。</span>
                    </>
                  ) : (
                    <>
                      12 craft habits.
                      <br />
                      52 auto checks.
                    </>
                  )}
                </h1>
                <p className="text-[15.5px] leading-[1.6] text-[var(--tone-ink-secondary)]">
                  {isZh
                    ? "免费开源，不用留邮箱。贴进 Claude、Cursor 或 Codex，帮任何界面挑毛病，也能顺手把代码改对。"
                    : "Free, open source, zero email wall. Drop into Claude, Cursor, or Codex to critique any UI — and fix the code right after."}
                </p>
              </div>

              <ol className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
                {[
                  {
                    zh: "复制单文件，或一行命令装好",
                    en: "Copy the review file or run one install command",
                  },
                  {
                    zh: "发给 Claude、Cursor 或 Codex",
                    en: "Use inside Claude, Cursor, or Codex",
                  },
                  {
                    zh: "让它帮界面挑毛病，或直接改干净",
                    en: "Get a plain review — or clean up the code",
                  },
                ].map((step, idx) => (
                  <li key={step.en} className="flex items-baseline gap-3 py-2.5 text-[14.5px]">
                    <span className="tone-tabular shrink-0 font-mono text-[13px] font-medium text-[var(--tone-ink-muted)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[var(--tone-ink)]">{isZh ? step.zh : step.en}</span>
                  </li>
                ))}
              </ol>

              {/* Direct Setup Box */}
              <div className="space-y-3">
                <ToneSegmentedControl<InstallTab>
                  ariaLabel={isZh ? "选择上手方式" : "Choose setup mode"}
                  size="sm"
                  value={installTab}
                  onChange={setInstallTab}
                  className="flex-wrap"
                  options={[
                    { value: "cli", label: isZh ? "一行安装" : "One-line CLI" },
                    { value: "paste", label: isZh ? "免装直贴" : "Copy & paste" },
                    { value: "browser", label: isZh ? "查线上网页" : "Browser check" },
                  ]}
                />

                <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-3 shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
                  <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--tone-ink-muted)]">
                    <span className="inline-flex min-w-0 items-center gap-1.5 truncate font-mono">
                      <Terminal
                        className="size-3.5 shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        {installTab === "cli"
                          ? "Claude Code · Cursor · Codex · Antigravity"
                          : installTab === "paste"
                            ? "skill/review.md · MIT"
                            : "DevTools Console"}
                      </span>
                    </span>
                    {installTab === "paste" ? (
                      <a
                        href="/skill/review.md"
                        target="_blank"
                        rel="noreferrer"
                        className="tone-focus inline-flex shrink-0 items-center gap-0.5 rounded-[var(--tone-radius-sm)] font-mono text-[12px] text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                      >
                        <span>{isZh ? "全文" : "Raw"}</span>
                        <ArrowUpRight className="size-3" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                  <div className="tone-no-scrollbar mt-1.5 overflow-x-auto font-mono text-[12.5px] leading-[1.6] whitespace-nowrap text-[var(--tone-ink)]">
                    {installTab === "paste"
                      ? isZh
                        ? "12 条界面常识 + 5 段评审格式（不绑组件库，直接粘进对话框就能审图）"
                        : "12 craft habits + 5-part review shape (any stack, paste into any chat)"
                      : activeInstallCode}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <ToneButton variant="primary" size="md" onClick={handleCopyInstall}>
                    {copiedHero ? (
                      <Check className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Copy className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    )}
                    <span>
                      {copiedHero
                        ? isZh
                          ? "已复制"
                          : "Copied"
                        : installTab === "cli"
                          ? isZh
                            ? "复制安装命令"
                            : "Copy install command"
                          : installTab === "paste"
                            ? isZh
                              ? "复制单文件评审稿"
                              : "Copy review file"
                            : isZh
                              ? "复制浏览器脚本"
                              : "Copy inspector script"}
                    </span>
                  </ToneButton>

                  <ToneButton
                    variant="secondary"
                    size="md"
                    onClick={() => scrollToElement("skill-habits")}
                  >
                    <span>{isZh ? "看 12 条常识" : "12 habits"}</span>
                    <ArrowDown className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </ToneButton>
                </div>
              </div>
            </div>

            {/* Right 7 cols: Real interactive Tone UI comparison specimen */}
            <div className="min-w-0 lg:col-span-7">
              <SkillMakeoverDemo
                locale={locale}
                mode={makeoverMode}
                onModeChange={setMakeoverMode}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Band 2: Three Practical Layers (3-col calm grid, zero nested box clutter) ── */}
      <FrameSection
        className="border-t border-[var(--tone-border-subtle)]"
        inner="px-4 py-12 sm:px-8 sm:py-16"
      >
        <div className="space-y-6">
          <h2 className="text-[22px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[26px]">
            {isZh ? "三个层次，用哪层算哪层" : "Three levels — use only what you need"}
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {[
              {
                num: "01",
                titleZh: "只审不改，任何项目都能用",
                titleEn: "Review only — works on any stack",
                bodyZh:
                  "不用换掉你现有的组件库。把截图、网址或代码发给 AI，先确认页面目标，再讲清哪几处不对、影响用户什么、给一个 10 分钟就能试出来的小改动。",
                bodyEn:
                  "Keep Tailwind, shadcn, Vue, or plain HTML. Share a screenshot or URL to get intent confirmation, user-cost findings, sharp questions, and one 10-minute test.",
              },
              {
                num: "02",
                titleZh: "查 52 种常见翻车，顺手把代码改干净",
                titleEn: "Run 52 automated checks & clean fixes",
                bodyZh:
                  "不止动嘴。自动查代码硬编码和样式漂移、真打开浏览器核验浅深双色画面、跑 12 项动效防卡顿检查，能改的直接修，并输出离线单文件对比报告。",
                bodyEn:
                  "Go beyond advice: check code, verify live Light & Dark visuals in a real browser, test 12 motion traps, apply deterministic fixes, and save an offline diff report.",
              },
              {
                num: "03",
                titleZh: "从头写新页，拿来就耐看",
                titleEn: "Build new screens clean from day one",
                bodyZh:
                  "引一行 CSS 普通网页就能变整齐，React / Vue / 手机端都有现成组件。AI 用到哪块才读不到 2 KB 的小卡片，不会把整套文档倒进对话里。",
                bodyEn:
                  "Drop in one CSS floor or pull React/Vue components on demand. Your agent reads only the slim 1.8 KB card it needs instead of bloating your context.",
              },
            ].map((tier) => (
              <div
                key={tier.num}
                className="min-w-0 space-y-2 border-t border-[var(--tone-border)] pt-4"
              >
                <div className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-muted)]">
                  {tier.num}
                </div>
                <h3 className="text-[16px] font-semibold text-[var(--tone-ink)]">
                  {isZh ? tier.titleZh : tier.titleEn}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[var(--tone-ink-secondary)]">
                  {isZh ? tier.bodyZh : tier.bodyEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </FrameSection>

      {/* ── Band 3: 12 Unified Core Principles (6 P0 Supreme Axioms + 6 P1 Craft Rules) ── */}
      <FrameSection
        id="skill-habits"
        className="scroll-mt-20 border-t border-[var(--tone-border-subtle)]"
        inner="px-4 py-12 sm:px-8 sm:py-16"
      >
        <div className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-[22px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[26px]">
              {isZh ? "它按这 12 条设计原则看页面" : "The 12 principles it enforces"}
            </h2>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={getLocalizedSystemTopicRoute(locale)}
                params={{ topic: "principles" }}
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[13px] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <span>{isZh ? "完整设计原则规范" : "Full principles spec"}</span>
                <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href="/skill/review.md"
                target="_blank"
                rel="noreferrer"
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[13px] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <span>/skill/review.md</span>
                <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Desktop 12-col interactive master-detail with explicit P0 / P1 tiers */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
            <nav
              aria-label={isZh ? "12 条核心设计原则列表" : "12 core principles list"}
              className="col-span-4 space-y-4"
            >
              <div className="space-y-1">
                <div className="px-3 pb-1 text-[12px] font-medium text-[var(--tone-ink)]">
                  {isZh ? "P0 · 最高公理（始终遵循）" : "P0 · Supreme Axioms (Always Obey)"}
                </div>
                <div className="space-y-0.5">
                  {SKILL_P0_PRINCIPLES.map((habit) => {
                    const active = habit.index === selectedHabitIdx;
                    return (
                      <button
                        key={habit.id}
                        type="button"
                        aria-current={active ? "true" : undefined}
                        onClick={() => setSelectedHabitIdx(habit.index)}
                        className={`tone-focus flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-[var(--tone-radius-md)] px-3 text-left text-[14px] transition-colors duration-[var(--tone-dur-micro)] ${
                          active
                            ? "tone-nav-item-active font-medium text-[var(--tone-ink)]"
                            : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        }`}
                      >
                        <span className="tone-tabular shrink-0 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                          {habit.code}
                        </span>
                        <span className="truncate">{isZh ? habit.zhName : habit.enName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1 border-t border-[var(--tone-border-subtle)] pt-4">
                <div className="px-3 pb-1 text-[12px] font-medium text-[var(--tone-ink-muted)]">
                  {isZh ? "P1 · 工艺守则（52 项自动检查）" : "P1 · Craft Rules (52 Auto Checks)"}
                </div>
                <div className="space-y-0.5">
                  {SKILL_P1_PRINCIPLES.map((habit) => {
                    const active = habit.index === selectedHabitIdx;
                    return (
                      <button
                        key={habit.id}
                        type="button"
                        aria-current={active ? "true" : undefined}
                        onClick={() => setSelectedHabitIdx(habit.index)}
                        className={`tone-focus flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-[var(--tone-radius-md)] px-3 text-left text-[14px] transition-colors duration-[var(--tone-dur-micro)] ${
                          active
                            ? "tone-nav-item-active font-medium text-[var(--tone-ink)]"
                            : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        }`}
                      >
                        <span className="tone-tabular shrink-0 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                          {habit.code}
                        </span>
                        <span className="truncate">{isZh ? habit.zhName : habit.enName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </nav>

            <div className="col-span-8 min-w-0">
              <ToneCard>
                <ToneCardHeader className="flex flex-wrap items-baseline justify-between gap-3">
                  <ToneCardTitle className="text-[18px] font-semibold text-[var(--tone-ink)]">
                    <span className="tone-tabular mr-2.5 font-mono text-[13px] font-medium text-[var(--tone-ink-muted)]">
                      {activeHabit.code}
                    </span>
                    {isZh ? activeHabit.zhName : activeHabit.enName}
                  </ToneCardTitle>
                  <span className="font-mono text-[12px] text-[var(--tone-ink-muted)]">
                    {activeHabit.tier === "p0"
                      ? isZh
                        ? "P0 · 最高公理"
                        : "P0 · Supreme Axiom"
                      : isZh
                        ? "P1 · 工艺守则"
                        : "P1 · Craft Rule"}
                  </span>
                </ToneCardHeader>
                <ToneCardContent className="space-y-5 pt-2">
                  <p className="text-[16px] leading-[1.65] text-[var(--tone-ink)]">
                    {isZh ? activeHabit.zhRule : activeHabit.enRule}
                  </p>

                  {activeHabit.tier === "p0" ? (
                    <p className="border-l-2 border-[var(--tone-border-strong)] pl-3.5 text-[14px] leading-[1.6] text-[var(--tone-ink-secondary)]">
                      {isZh ? SKILL_PRINCIPLES_CHARTER.zh : SKILL_PRINCIPLES_CHARTER.en}
                    </p>
                  ) : null}

                  <div className="grid grid-cols-2 gap-4 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4">
                    <div className="space-y-1">
                      <div className="text-[13px] font-medium text-[var(--tone-danger-ink)]">
                        {isZh ? "常见毛病" : "Avoid"}
                      </div>
                      <div className="text-[14px] leading-[1.55] text-[var(--tone-ink-secondary)]">
                        {isZh ? activeHabit.zhBad : activeHabit.enBad}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[13px] font-medium text-[var(--tone-ink)]">
                        {isZh ? "更好的做法" : "Better"}
                      </div>
                      <div className="text-[14px] leading-[1.55] text-[var(--tone-ink-secondary)]">
                        {isZh ? activeHabit.zhGood : activeHabit.enGood}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3">
                    <span className="font-mono text-[12.5px] text-[var(--tone-ink-muted)]">
                      {isZh ? activeHabit.zhCheck : activeHabit.enCheck}
                    </span>
                    <Link
                      to={getLocalizedSystemTopicRoute(locale)}
                      params={{ topic: "principles" }}
                      className="tone-focus inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] text-[13px] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                    >
                      <span>{isZh ? "查看交互示范" : "Interactive spec"}</span>
                      <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>
                </ToneCardContent>
              </ToneCard>
            </div>
          </div>

          {/* Mobile & Tablet (< lg): Clean two-tier native ToneAccordion (Quiet Hairline Flush) */}
          <div className="space-y-6 lg:hidden">
            <div className="space-y-2.5">
              <div className="text-[13px] font-medium text-[var(--tone-ink)]">
                {isZh ? "P0 · 最高公理（始终遵循）" : "P0 · Supreme Axioms (Always Obey)"}
              </div>
              <p className="border-l-2 border-[var(--tone-border-strong)] pl-3 text-[14px] leading-[1.6] text-[var(--tone-ink-secondary)]">
                {isZh ? SKILL_PRINCIPLES_CHARTER.zh : SKILL_PRINCIPLES_CHARTER.en}
              </p>
              <ToneAccordion items={mobileP0AccordionItems} defaultValue={["subtract-first"]} />
            </div>

            <div className="space-y-2.5 border-t border-[var(--tone-border-subtle)] pt-5">
              <div className="text-[13px] font-medium text-[var(--tone-ink-muted)]">
                {isZh ? "P1 · 工艺守则（52 项自动检查）" : "P1 · Craft Rules (52 Auto Checks)"}
              </div>
              <ToneAccordion items={mobileP1AccordionItems} />
            </div>
          </div>
        </div>
      </FrameSection>

      {/* ── Band 4: Output Shape Preview (What your agent actually replies) ── */}
      <FrameSection
        className="border-t border-[var(--tone-border-subtle)]"
        inner="px-4 py-12 sm:px-8 sm:py-16"
      >
        <div className="mx-auto max-w-[920px] space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-[22px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[26px]">
              {isZh ? "装完后，AI 会按这个格式回你" : "What your agent replies after setup"}
            </h2>
            <ToneSegmentedControl<OutputPreviewTab>
              ariaLabel={isZh ? "切换输出预览" : "Switch output preview"}
              size="sm"
              value={outputTab}
              onChange={setOutputTab}
              options={[
                { value: "review", label: isZh ? "审界面回复" : "Review shape" },
                { value: "audit", label: isZh ? "52 项检查" : "52 checks" },
                { value: "context", label: isZh ? "按需读文档" : "Lean context" },
              ]}
            />
          </div>

          <ToneCard>
            <ToneCardHeader className="flex flex-row items-center justify-between gap-3">
              <span className="truncate font-mono text-[13px] text-[var(--tone-ink-muted)]">
                {outputTab === "review"
                  ? "skill/review.md"
                  : outputTab === "audit"
                    ? "tone.mjs verify --motion"
                    : "r/tone/start.md -> api/<slug>.md"}
              </span>
              <ToneCopyButton
                value={outputPreviewCopy}
                variant="ghost"
                size="icon-sm"
                locale={locale}
              />
            </ToneCardHeader>
            <ToneCardContent className="pt-1">
              <div className="tone-no-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4 font-mono text-[13px] leading-[1.7] text-[var(--tone-ink-secondary)] sm:p-5">
                {outputTab === "review" ? (
                  <div className="space-y-3">
                    <div className="text-[var(--tone-ink-muted)]">
                      {isZh
                        ? "<!-- 12 条界面常识与评审原则（共 98 行） -->"
                        : "<!-- 12 craft habits & review posture (98 lines) -->"}
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--tone-ink)]">
                        {isZh ? "### 这页想干嘛" : "### Summary"}
                      </div>
                      <div>
                        {isZh
                          ? "一句话复述目标用户、场景和首屏核心任务（先确认没误解再挑刺）。"
                          : "What I think you're going for, who it's for, and its main job."}
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--tone-ink)]">
                        {isZh ? "### 哪几处不对" : "### What's off"}
                      </div>
                      <div>
                        {isZh
                          ? "- [位置] 肉眼可见的事实 → 用户付出的代价 → 具体改法（留白分层 · P0-04）"
                          : "- [Location] visible fact -> what it costs the user -> concrete fix (Space Over Chrome · P0-04)"}
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--tone-ink)]">
                        {isZh ? "### 值得你想想的问题" : "### Questions to push it"}
                      </div>
                      <div>
                        {isZh
                          ? "1. 让你重新看一眼优先级和取舍的 1–2 个追问（零冗余文案 · P0-02）"
                          : "1. 1–2 sharp questions that make you look again at priority (Zero Filler Copy · P0-02)"}
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--tone-ink)]">
                        {isZh ? "### 一个 10 分钟小实验" : "### One thing to try"}
                      </div>
                      <div>
                        {isZh
                          ? "一个几分钟就能试出来的最小改动，立刻看得出高低差距。"
                          : "One concrete experiment small enough to try in ten minutes."}
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--tone-ink)]">
                        {isZh ? "### 做得好的地方（别改坏）" : "### Working well"}
                      </div>
                      <div>
                        {isZh
                          ? "1–2 处已经很稳的决定，后面改代码时务必保留。"
                          : "1–2 strong choices edits must not flatten."}
                      </div>
                    </div>
                  </div>
                ) : outputTab === "audit" ? (
                  <div className="space-y-2">
                    <div className="text-[var(--tone-ink)]">
                      $ tone.mjs verify http://localhost:3000 --motion
                    </div>
                    <div>
                      {isZh
                        ? "代码静态检查（24 项）······ 0 处违规"
                        : "Static code checks (24) ······· 0 errors"}
                    </div>
                    <div>
                      {isZh
                        ? "实机浅/深双模视觉（16 项）·· 全部通过"
                        : "Light & Dark live visuals (16) · PASS"}
                    </div>
                    <div>
                      {isZh
                        ? "动效防卡顿检查（12 项）···· 全部通过"
                        : "Live motion checks (12) ······· PASS"}
                    </div>
                    <div className="pt-1 text-[var(--tone-ink)]">
                      {isZh
                        ? "已输出单文件对比报告 → .tone/compare/index.html"
                        : "Saved single-file diff report -> .tone/compare/index.html"}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="text-[var(--tone-ink)]">
                      {isZh
                        ? "任务：给设置页加一个删除确认弹窗"
                        : "Task: Add a delete confirmation dialog to Settings"}
                    </div>
                    <div>
                      {isZh
                        ? "→ 只读 start.md (1.5 KB) + api/dialog.md (1.8 KB)"
                        : "-> Loaded start.md (1.5 KB) + api/dialog.md (1.8 KB)"}
                    </div>
                    <div>
                      {isZh
                        ? "→ 跳过 170 KB 样式表与 60 KB 完整手册（省下 97% 上下文）"
                        : "-> Skipped 170 KB CSS & 60 KB spec (97% context saved)"}
                    </div>
                    <div className="pt-1 text-[var(--tone-ink)]">
                      {isZh
                        ? "→ 完成后另开干净视角核对浅深双色与键盘焦点归位"
                        : "-> Verified Light/Dark contrast & focus restore cleanly"}
                    </div>
                  </div>
                )}
              </div>
            </ToneCardContent>
          </ToneCard>
        </div>
      </FrameSection>

      {/* ── Band 5: Interactive Self-Checklist (ToneCheckbox) + Honest Non-Fit Boundaries ── */}
      <FrameSection
        className="border-t border-[var(--tone-border-subtle)]"
        inner="px-4 py-12 sm:px-8 sm:py-16"
      >
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <h2 className="text-[22px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[26px]">
              {isZh ? "勾一下你遇到的问题" : "Check what sounds familiar"}
            </h2>

            <div className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
              {SKILL_FOR_ITEMS.map((item) => {
                const checked = checkedFor.includes(item.id);
                return (
                  <div key={item.id} className="py-3.5">
                    <ToneCheckbox
                      checked={checked}
                      onCheckedChange={(val) => toggleFor(item.id, val)}
                      label={isZh ? item.zh : item.en}
                    />
                  </div>
                );
              })}
            </div>

            {checkedFor.length > 0 ? (
              <ToneAlert
                tone="neutral"
                title={
                  isZh
                    ? `中了 ${checkedFor.length} 条，建议直接从这里开始`
                    : `${checkedFor.length} checked — fastest way to start`
                }
                action={
                  <ToneButton
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setInstallTab(recommendedTab);
                      scrollToElement("skill-setup");
                    }}
                  >
                    {isZh ? "切换到推荐方式" : "Use recommended setup"}
                  </ToneButton>
                }
              >
                {recommendedTab === "paste"
                  ? isZh
                    ? "先复制免装单文件粘进你常用的对话框，附张截图 30 秒就能看效果。"
                    : "Start by pasting the standalone review file into your chat with a screenshot — 30 seconds, zero setup."
                  : isZh
                    ? "跑一行命令把完整 Skill 装到本地，顺手查全站 52 项问题与浅深双模画面。"
                    : "Run the one-line installer to scan your repo across 52 checks and verify Light & Dark."}
              </ToneAlert>
            ) : null}
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-5">
            <h2 className="text-[22px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[26px]">
              {isZh ? "什么情况不适合用" : "When to skip it"}
            </h2>

            <ul className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)] text-[14.5px] leading-[1.65] text-[var(--tone-ink-secondary)]">
              {(isZh ? SKILL_NOT_FOR_ITEMS.zh : SKILL_NOT_FOR_ITEMS.en).map((line) => (
                <li key={line} className="py-3.5">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </FrameSection>

      {/* ── Band 6: Quiet Hairline Flush FAQ (ToneAccordion) + Clean Closing Directory ── */}
      <FrameSection
        className="border-t border-[var(--tone-border-subtle)]"
        inner="px-4 py-12 sm:px-8 sm:py-16"
      >
        <div className="mx-auto max-w-[920px] space-y-12">
          <div className="space-y-4">
            <h2 className="text-[22px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[26px]">
              {isZh ? "常见问题" : "Questions"}
            </h2>
            <ToneAccordion items={faqAccordionItems} type="multiple" defaultValue={["free"]} />
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="space-y-1">
              <div className="text-[17px] font-semibold text-[var(--tone-ink)]">
                {isZh ? "免费开源，现在就能试" : "Free, open source, ready now"}
              </div>
              <p className="text-[14px] text-[var(--tone-ink-secondary)]">
                {isZh
                  ? "需要完整的协议端点、SDK 或组件源码，可以直接进开发者页面。"
                  : "Looking for the full registry endpoints, SDK demos, or component docs?"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <ToneButton
                variant="primary"
                size="sm"
                onClick={() => scrollToElement("skill-setup")}
              >
                {isZh ? "回到顶部获取" : "Get the skill"}
              </ToneButton>
              <ToneButton
                variant="secondary"
                size="sm"
                render={<Link to={getLocalizedAiRoute(locale)} />}
              >
                <span>{isZh ? "全部 AI 接口" : "For AI"}</span>
                <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              </ToneButton>
              <ToneButton
                variant="ghost"
                size="sm"
                render={<Link to={getLocalizedComponentsRoute(locale)} />}
              >
                {isZh ? "组件" : "Components"}
              </ToneButton>
              <ToneButton
                variant="ghost"
                size="sm"
                render={<Link to={getLocalizedSystemRoute(locale)} />}
              >
                {isZh ? "设计规范" : "System"}
              </ToneButton>
            </div>
          </div>
        </div>
      </FrameSection>
    </main>
  );
}
