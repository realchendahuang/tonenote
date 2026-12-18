import { triggerToneSound } from "@registry/systems/brands/tone/modules/format";
import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { triggerToneHaptic } from "@registry/systems/brands/tone/modules/runtime";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneMark } from "@registry/systems/brands/tone/modules/ui/mark";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { Link } from "@tanstack/react-router";
import {
  TONE_BRAND_HOUSE,
  TONE_P0_PRINCIPLES,
  TONE_P1_PRINCIPLES,
  type Locale,
  type TonePrinciple,
  type TonePrincipleId,
} from "@tonenote/core";
import {
  AlertTriangle,
  Archive,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronDown,
  FileText,
  Globe,
  Pause,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Settings,
} from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import {
  SystemSpecFooter,
  type SystemTokenItem,
} from "@/components/system/system-stage-primitives";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { getLocalizedAiRoute, getLocalizedSystemTopicRoute } from "@/lib/locale-url";

/* ==========================================================================
 * 01 · Principles (设计原则) — 10 Core Principles with 4D Tactile Flip Cards
 *
 * Each principle shows the recommended design on the front of a tactile
 * double-sided 3D card; clicking anywhere on the card flips it smoothly
 * in 3D space to inspect the counterexample on the back.
 * ========================================================================== */

interface PrincipleEssayCopy {
  readonly zhThesis: string;
  readonly enThesis: string;
  readonly zhBody: string;
  readonly enBody: string;
  readonly deepDiveSlug?: string;
  readonly deepDiveZh?: string;
  readonly deepDiveEn?: string;
}

const PRINCIPLE_ESSAY_COPY: Record<TonePrincipleId, PrincipleEssayCopy> = {
  "occams-razor": {
    zhThesis: "页面看着乱，先试着删掉一个元素。",
    enThesis: "When a screen feels crowded, try deleting something first.",
    zhBody:
      "标题前的带框图标、凑字数的标签、重复的底栏都会分散视线。拿掉后如果信息依然完整、操作依然清楚，它本来就不用放上去。",
    enBody:
      "Boxed title icons, filler pills, and repeated footer rows all compete for attention. If removing an element leaves comprehension and action intact, leave it out.",
  },
  "separation-of-concerns": {
    zhThesis: "一页只处理一件事，不同概念分到不同页面。",
    enThesis: "Give each screen one clear job, and separate unrelated concepts.",
    zhBody:
      "写作页旁边塞着套餐促销，底下又挂着成员权限，人就得在几种完全不同的任务之间来回切换。编辑归编辑，成员归成员，账单归账单，边界清楚用着才省心。",
    enBody:
      "Mixing an active editor with billing upsells and member roles forces constant context switching. Keep writing, team management, and billing in their own views.",
    deepDiveSlug: "layout",
    deepDiveZh: "布局与间距",
    deepDiveEn: "Layout & Spacing",
  },
  "progressive-disclosure": {
    zhThesis: "常用的直接放外面，默认项后台生效，高阶配置收起来按需展开。",
    enThesis:
      "Keep frequent controls up front, apply defaults silently, and fold advanced options.",
    zhBody:
      "把十几个低频参数和「已自动匹配东八区」提示条堆在首屏，表单会变得很长。高频选项直接摆在手边，常识默认项进设置页静默生效，独立域名等高阶配置点开再填。",
    enBody:
      "Dumping every low-frequency setting and auto-detected banner onto the first screen creates noise. Keep daily controls reachable, apply routine defaults quietly in Settings, and fold advanced fields until needed.",
    deepDiveSlug: "settings",
    deepDiveZh: "设置与偏好",
    deepDiveEn: "Settings",
  },
  "space-and-material": {
    zhThesis: "靠留白和对齐分组；正文用实心底色，毛玻璃只留给浮层。",
    enThesis: "Group with space and alignment; keep reading panels solid and glass on overlays.",
    zhBody:
      "外框套灰框再套描边小卡，视线会被线条切碎。拆掉多余嵌套，用统一间距和细分隔线来分层；正文和表格保持实心不透明背景，半透明玻璃只用在悬浮导航和浮层胶囊上。",
    enBody:
      "Nested bordered boxes chop content into noisy frames. Use consistent spacing and hairline dividers on opaque reading panels, and save translucent glass strictly for floating overlays.",
    deepDiveSlug: "materials",
    deepDiveZh: "材质与玻璃",
    deepDiveEn: "Materials",
  },
  "single-focus-restraint": {
    zhThesis: "一个区域只突出一个主按钮，颜色留给焦点和异常。",
    enThesis: "Highlight one primary action per view and save color for focus and alerts.",
    zhBody:
      "按 90 / 9 / 1 控制用色：90% 中性底色，9% 黑白灰文字和线条，不到 1% 的彩色留给唯一的主操作或异常提醒。其余按钮降阶处理，主次一眼就能分清。",
    enBody:
      "Follow a 90 / 9 / 1 color budget: ninety percent neutral ground, nine percent monochrome ink, and under one percent color for a single primary CTA or real warning.",
    deepDiveSlug: "color",
    deepDiveZh: "色彩体系",
    deepDiveEn: "Color",
  },
  "recognition-and-clarity": {
    zhThesis: "把选项摆出来让人直接选，按钮写清具体动作。",
    enThesis: "Show visible choices instead of codes, and label every action plainly.",
    zhBody:
      "别让用户凭空记代码，直接把可选版式摆在手边。删掉「01 · 配置面板」这类编号眉标和重复标题的副文案，按钮直接写「保存版式」「删除草稿」。",
    enBody:
      "Put real choices directly in front of the user instead of asking for memorized codes. Cut numbered eyebrows and repetitive subtitles, and name every button with its exact action.",
    deepDiveSlug: "writing",
    deepDiveZh: "文案与格式",
    deepDiveEn: "Writing & Format",
  },
  "consistency-and-conventions": {
    zhThesis: "沿用大家熟悉的快捷键习惯，全站按钮位置和用词保持一致。",
    enThesis: "Follow familiar shortcuts and keep button placement and wording consistent.",
    zhBody:
      "⌘K 搜索、Esc 关闭弹窗这类通用习惯直接沿用。在产品内部固定左次右主的按钮顺序，严格区分「移出列表」和「彻底删除」，学一次就能全站通用。",
    enBody:
      "Honor shared shortcuts like ⌘K for search and Esc to close. Inside the app, keep secondary-left/primary-right button order fixed and separate reversible 'Remove' from permanent 'Delete'.",
    deepDiveSlug: "keyboards",
    deepDiveZh: "键盘与快捷键",
    deepDiveEn: "Keyboards",
  },
  "responsive-feedback": {
    zhThesis: "常规交互动效收在 250ms 内，跳动的数字用等宽对齐。",
    enThesis: "Keep routine transitions under 250ms and use tabular numerals for live numbers.",
    zhBody:
      "高频点击的控件放半秒动画只会觉得卡。把过渡收在 250ms 内，收起比展开更快，连点随时可打断；计时器和动态指标一律开启 tabular-nums，数字跳动时保持对齐不抖。",
    enBody:
      "A half-second transition on a frequent control feels laggy. Keep motion under 250ms with faster exits and clean interruption, and set live counters in tabular-nums so digits never jitter.",
    deepDiveSlug: "motion",
    deepDiveZh: "动态效果",
    deepDiveEn: "Motion",
  },
  "forgiving-recovery": {
    zhThesis: "可逆操作直接生效并给「撤销」，不可逆前再弹窗说清后果。",
    enThesis: "Use Undo for reversible actions; reserve confirmation dialogs for permanent loss.",
    zhBody:
      "归档草稿这种随时能恢复的小事不用弹窗拦截，直接执行并递上「撤销」按钮。只有永久删除这类无法挽回的操作，才弹窗把后果讲清楚。",
    enBody:
      "Let harmless reversible edits happen right away with an Undo button instead of a nagging modal. Save confirmation dialogs for permanent loss with clear consequences.",
    deepDiveSlug: "feedback",
    deepDiveZh: "反馈与通知",
    deepDiveEn: "Feedback & Alerts",
  },
  "accessible-by-default": {
    zhThesis: "鼠标、键盘、手机触屏和中文输入法，都得一样顺手。",
    enThesis: "Mouse, keyboard, mobile touch, and CJK IME should all work reliably.",
    zhBody:
      "深浅模式下对比度达标，键盘 Tab 有清晰双环焦点，手机端按钮热区不低于 44px，表单响应回车前先判断中文输入法是否还在选词（isComposing）。",
    enBody:
      "Meet contrast in light and dark modes, preserve clear keyboard focus rings, size mobile touch targets to at least 44px, and check isComposing before submitting on Enter.",
    deepDiveSlug: "accessibility",
    deepDiveZh: "无障碍规范",
    deepDiveEn: "Accessibility",
  },
};

function padTwo(n: number): string {
  return String(n).padStart(2, "0");
}

function formatReadingClock(ticks: number): string {
  const mins = Math.floor(ticks / 6000);
  const secs = Math.floor((ticks % 6000) / 100);
  const cs = ticks % 100;
  return `${padTwo(mins)}:${padTwo(secs)}.${padTwo(cs)}`;
}

/* ==========================================================================
 * 4D Tactile Double-Sided Flip Card
 *
 * - Front face: Recommended design (clean solid paper card)
 * - Back face:  Counterexample (matte recessed card, 180deg rotated)
 * - Click anywhere outside inner controls (or the corner flip button) to flip
 * - Subtle pointer-driven 3D micro-tilt + specular sheen on fine desktop pointers
 * - Instant non-spatial swap under prefers-reduced-motion / instant mode
 * ========================================================================== */

const INTERACTIVE_SELECTOR =
  "button, a, input, textarea, select, label, [role='switch'], [role='button'], [role='tab'], [role='tablist'], [role='checkbox'], [role='slider'], [data-no-flip]";

const FLIP_SPRING = {
  type: "spring" as const,
  stiffness: 220,
  damping: 24,
  mass: 0.9,
};

const TILT_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 28,
  mass: 0.6,
};

function TactileFlipCard({
  locale,
  frontLabel,
  backLabel,
  extraControl,
  frontContent,
  backContent,
  minHeightClass = "min-h-[176px]",
}: {
  locale: Locale;
  frontLabel: string;
  backLabel: string;
  extraControl?: React.ReactNode;
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
  minHeightClass?: string;
}) {
  const t = useLocaleCopy("system-brand", locale);
  const motionMode = useToneMotionMode();
  const instantLike = motionMode === "instant" || motionMode === "reduced";
  const [flipped, setFlipped] = React.useState(false);
  const [isFlipping, setIsFlipping] = React.useState(false);
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement | null>(null);

  const handleFlip = React.useCallback(() => {
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    if (!instantLike) setIsFlipping(true);
    setFlipped((prev) => !prev);
  }, [instantLike]);

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest(INTERACTIVE_SELECTOR)) return;
    handleFlip();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (instantLike || e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--flip-gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--flip-gy", `${(py * 100).toFixed(1)}%`);
    setTilt({
      rx: (0.5 - py) * 5,
      ry: (px - 0.5) * 6,
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const showFront = !flipped || isFlipping;
  const showBack = flipped || isFlipping;

  const frontFace = (
    <div
      aria-hidden={flipped}
      inert={flipped}
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        visibility: showFront ? "visible" : "hidden",
      }}
      className={[
        "relative col-start-1 row-start-1 flex flex-col justify-between overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 transition-shadow duration-[var(--tone-dur-micro)] sm:p-6",
        minHeightClass,
        hovered ? "shadow-[var(--tone-shadow-md)]" : "shadow-[var(--tone-shadow-sm)]",
        flipped ? "pointer-events-none" : "pointer-events-auto",
      ].join(" ")}
    >
      {!instantLike ? (
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(460px circle at var(--flip-gx, 50%) var(--flip-gy, 20%), color-mix(in srgb, var(--tone-ink) 4.5%, transparent), transparent 65%)",
          }}
          className={[
            "pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-[var(--tone-dur-micro)]",
            hovered ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
      ) : null}

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
          {frontLabel}
        </span>
        <div className="flex items-center gap-2">
          {extraControl}
          <button
            type="button"
            onClick={handleFlip}
            aria-label={t("翻到反面", "Flip to back")}
            className="tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-strong)] hover:text-[var(--tone-ink)]"
          >
            <span>{backLabel}</span>
            <RotateCw
              size={12}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
              className="shrink-0"
            />
          </button>
        </div>
      </div>

      <div className="relative z-10 my-auto cursor-auto pt-4 select-text">{frontContent}</div>
    </div>
  );

  const backFace = (
    <div
      aria-hidden={!flipped}
      inert={!flipped}
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: instantLike ? undefined : "rotateY(180deg)",
        visibility: showBack ? "visible" : "hidden",
      }}
      className={[
        "relative col-start-1 row-start-1 flex flex-col justify-between overflow-hidden rounded-[var(--tone-radius-xl)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-5 transition-shadow duration-[var(--tone-dur-micro)] sm:p-6",
        minHeightClass,
        hovered ? "shadow-[var(--tone-shadow-md)]" : "shadow-[var(--tone-shadow-sm)]",
        !flipped ? "pointer-events-none" : "pointer-events-auto",
      ].join(" ")}
    >
      {!instantLike ? (
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(460px circle at var(--flip-gx, 50%) var(--flip-gy, 20%), color-mix(in srgb, var(--tone-ink) 4%, transparent), transparent 65%)",
          }}
          className={[
            "pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-[var(--tone-dur-micro)]",
            hovered ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
      ) : null}

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
          {backLabel}
        </span>
        <div className="flex items-center gap-2">
          {extraControl}
          <button
            type="button"
            onClick={handleFlip}
            aria-label={t("翻回正面", "Flip back to front")}
            className="tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg)]"
          >
            <RotateCcw
              size={12}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
              className="shrink-0"
            />
            <span>{frontLabel}</span>
          </button>
        </div>
      </div>

      <div className="relative z-10 my-auto cursor-auto pt-4 select-text">{backContent}</div>
    </div>
  );

  if (instantLike) {
    return (
      <div ref={cardRef} onClick={handleCardClick} className="grid cursor-pointer select-none">
        {flipped ? backFace : frontFace}
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      style={{ perspective: "1400px" }}
      onClick={handleCardClick}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="cursor-pointer select-none"
    >
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={TILT_SPRING}
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={FLIP_SPRING}
          onAnimationComplete={() => setIsFlipping(false)}
          style={{ transformStyle: "preserve-3d" }}
          className="grid"
        >
          {frontFace}
          {backFace}
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ==========================================================================
 * 10 Interactive Double-Sided Flip Cards
 * ========================================================================== */

function PrincipleFigure({
  principleId,
  locale,
}: {
  principleId: TonePrincipleId;
  locale: Locale;
}) {
  const t = useLocaleCopy("system-brand", locale);
  const motionMode = useToneMotionMode();
  const instantLike = motionMode === "instant" || motionMode === "reduced";

  // 01 — Occam's Razor
  const [archiveOn, setArchiveOn] = React.useState(true);

  // 02 — Separation of Concerns
  const [concernTab, setConcernTab] = React.useState<"write" | "members" | "billing">("write");

  // 03 — Progressive Disclosure
  const [fontStep, setFontStep] = React.useState<"standard" | "relaxed">("standard");
  const [advancedOpen, setAdvancedOpen] = React.useState(false);
  const [domainVal, setDomainVal] = React.useState("docs.tonenote.app");

  // 05 — Single Focus & 90/9/1
  const [issuePublished, setIssuePublished] = React.useState(false);

  // 06 — Recognition & Clarity
  const [pickedLayout, setPickedLayout] = React.useState<"standard" | "compact" | "spacious">(
    "standard"
  );
  const [savedLayout, setSavedLayout] = React.useState(false);

  // 08 — Responsive Feedback (motion speed + tabular clock)
  const [slowOpen, setSlowOpen] = React.useState(false);
  const [fastOpen, setFastOpen] = React.useState(false);
  const [clockRunning, setClockRunning] = React.useState(false);
  const [clockTicks, setClockTicks] = React.useState(25842); // 04:18.42
  React.useEffect(() => {
    if (!clockRunning) return;
    const id = window.setInterval(() => {
      setClockTicks((prev) => (prev + 7) % 60000);
    }, 110);
    return () => window.clearInterval(id);
  }, [clockRunning]);

  // 09 — Forgiving Recovery
  const [nagConfirmOpen, setNagConfirmOpen] = React.useState(false);
  const [archivedNote, setArchivedNote] = React.useState(false);

  // 10 — Accessible by Default
  const [noteInput, setNoteInput] = React.useState("");
  const [savedNotes, setSavedNotes] = React.useState<string[]>(() => [
    t("记得把手机端按钮热区改成 44px。", "Remember to raise mobile button targets to 44px."),
  ]);
  const [imeGuardNote, setImeGuardNote] = React.useState(false);

  const frontLabel = t("推荐", "Recommended");
  const backLabel = t("反例", "Avoid");

  switch (principleId) {
    case "occams-razor":
      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={frontLabel}
          backLabel={backLabel}
          frontContent={
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("每日自动备份", "Daily auto-backup")}
                </div>
                <div className="tone-tabular mt-1 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {archiveOn
                    ? t("每天 06:30 自动备份到本地", "Backs up locally every day at 06:30")
                    : t("已暂停自动备份", "Automatic backup paused")}
                </div>
              </div>
              <ToneSwitch
                checked={archiveOn}
                onCheckedChange={setArchiveOn}
                ariaLabel={t("正例：每日自动备份", "Recommended: Daily auto-backup")}
              />
            </div>
          }
          backContent={
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)]">
                    <Settings
                      size={16}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {t("每日自动备份", "Daily auto-backup")}
                      </span>
                      <ToneBadge tone="neutral">{t("核心", "Core")}</ToneBadge>
                      <ToneBadge tone="neutral">{t("推荐开启", "Recommended")}</ToneBadge>
                    </div>
                    <div className="mt-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("保障您的日常笔记安全同步至云端", "Keep your daily notes safely synced")}
                    </div>
                  </div>
                </div>
                <ToneSwitch
                  checked={archiveOn}
                  onCheckedChange={setArchiveOn}
                  ariaLabel={t("反例：每日自动备份", "Avoid: Daily auto-backup")}
                />
              </div>
              <div className="border-t border-[var(--tone-border)] pt-2.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t(
                  "状态：运行中 · 类型：本地快照 · 策略：标准",
                  "Status: Active · Type: Snapshot · Tier: Standard"
                )}
              </div>
            </div>
          }
        />
      );

    case "separation-of-concerns":
      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={frontLabel}
          backLabel={backLabel}
          frontContent={
            <div className="space-y-3.5">
              <ToneSegmentedControl<"write" | "members" | "billing">
                size="sm"
                locale={locale}
                ariaLabel={t("切换页面", "Switch view")}
                value={concernTab}
                onChange={setConcernTab}
                options={[
                  { value: "write", label: t("写作", "Write") },
                  { value: "members", label: t("成员", "Members") },
                  { value: "billing", label: t("订阅", "Billing") },
                ]}
              />

              {concernTab === "write" ? (
                <div className="space-y-1.5 border-t border-[var(--tone-border-subtle)] pt-3">
                  <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {t("v1.4 更新日志草稿", "v1.4 changelog draft")}
                  </div>
                  <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.7] text-[var(--tone-ink-secondary)]">
                    {t(
                      "这一页只放编辑器和文档正文，成员权限和账单管理放到各自页面。",
                      "This view stays dedicated to writing; team permissions and billing live in their own pages."
                    )}
                  </p>
                </div>
              ) : concernTab === "members" ? (
                <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-1 text-[length:calc(14px*var(--tone-font-scale,1))]">
                  <div className="flex items-center justify-between py-2">
                    <span className="font-medium text-[var(--tone-ink)]">
                      {t("林岚", "Lin Lan")}
                    </span>
                    <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("管理员", "Admin")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="font-medium text-[var(--tone-ink)]">
                      {t("周默", "Zhou Mo")}
                    </span>
                    <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("协作者", "Editor")}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3">
                  <div>
                    <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {t("团队版 · 年付", "Team plan · Annual")}
                    </div>
                    <div className="tone-tabular mt-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("下次续期：2027 年 3 月 18 日", "Renews Mar 18, 2027")}
                    </div>
                  </div>
                  <ToneButton variant="secondary" size="xs">
                    {t("查看账单", "Invoices")}
                  </ToneButton>
                </div>
              )}
            </div>
          }
          backContent={
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:calc(12.5px*var(--tone-font-scale,1))]">
                <span className="truncate text-[var(--tone-ink-secondary)]">
                  {t("限时升级专业版，解锁无限协作者", "Upgrade to Pro for unlimited seats")}
                </span>
                <span className="shrink-0 font-medium text-[var(--tone-ink)]">
                  {t("去付费", "Upgrade")}
                </span>
              </div>
              <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
                <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("v1.4 更新日志草稿", "v1.4 changelog draft")}
                </div>
                <div className="mt-1 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t(
                    "正在写正文，上下塞满了付费横幅和成员设置…",
                    "Writing gets interrupted by billing banners and role settings…"
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--tone-border)] pt-2 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                <span>
                  {t(
                    "成员权限：林岚（管理员）· 周默（协作者）",
                    "Roles: Lin (Admin) · Zhou (Editor)"
                  )}
                </span>
                <span>{t("管理成员", "Manage")}</span>
              </div>
            </div>
          }
        />
      );

    case "progressive-disclosure":
      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={frontLabel}
          backLabel={backLabel}
          frontContent={
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("阅读行距", "Line spacing")}
                </span>
                <ToneSegmentedControl<"standard" | "relaxed">
                  size="sm"
                  locale={locale}
                  ariaLabel={t("切换阅读行距", "Choose line spacing")}
                  value={fontStep}
                  onChange={setFontStep}
                  options={[
                    { value: "standard", label: t("标准", "Standard") },
                    { value: "relaxed", label: t("舒展", "Relaxed") },
                  ]}
                />
              </div>

              <div className="border-t border-[var(--tone-border-subtle)] pt-3">
                <button
                  type="button"
                  aria-expanded={advancedOpen}
                  onClick={() => setAdvancedOpen((v) => !v)}
                  className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] py-1 text-left text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                >
                  <span>{t("高阶选项（独立域名）", "Advanced (custom domain)")}</span>
                  <ChevronDown
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className={[
                      "shrink-0 transition-transform duration-[var(--tone-dur-control)]",
                      advancedOpen ? "rotate-180" : "",
                    ].join(" ")}
                  />
                </button>

                <ToneCollapse open={advancedOpen} innerClassName="pt-2.5">
                  <ToneInput
                    size="sm"
                    locale={locale}
                    value={domainVal}
                    onChange={(e) => setDomainVal(e.target.value)}
                    aria-label={t("独立域名", "Custom domain")}
                    placeholder="docs.tonenote.app"
                  />
                </ToneCollapse>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-3">
              <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                <Globe
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  className="shrink-0 text-[var(--tone-ink-muted)]"
                />
                <span className="truncate">
                  {t(
                    "已自动匹配：东八区 · 简体中文 · 跟随系统外观",
                    "Auto-detected: UTC+8 · English · System theme"
                  )}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5">
                  {t("RSS 缓存：300s", "RSS TTL: 300s")}
                </div>
                <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5">
                  {t("Webhook：未配置", "Webhook: None")}
                </div>
              </div>
              <ToneInput
                size="sm"
                disabled
                value=""
                placeholder={t(
                  "独立域名（未开启时禁用）",
                  "Custom domain (disabled until enabled)"
                )}
                aria-label={t("反例：禁用中的独立域名", "Avoid: disabled custom domain")}
              />
            </div>
          }
        />
      );

    case "space-and-material":
      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={frontLabel}
          backLabel={backLabel}
          frontContent={
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("本月统计", "Monthly stats")}
                </span>
                <ToneGlass
                  tier="floating"
                  rounded="pill"
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
                >
                  <Bookmark
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                  <span>{t("悬浮目录 · 第 3 节", "Floating · Sec. 3")}</span>
                </ToneGlass>
              </div>

              <div className="grid grid-cols-2 divide-x divide-[var(--tone-border)]">
                <div className="pr-4">
                  <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("本月完成", "Completed")}
                  </div>
                  <div className="tone-tabular mt-1 text-[length:calc(22px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    {t("14 项", "14")}
                  </div>
                </div>
                <div className="pl-5">
                  <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("累计字数", "Words written")}
                  </div>
                  <div className="tone-tabular mt-1 text-[length:calc(22px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    {t("3,840 字", "3,840")}
                  </div>
                </div>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-3">
              <div className="rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2">
                <div className="grid grid-cols-2 gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-2">
                  <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5">
                    <div className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("本月完成", "Completed")}
                    </div>
                    <div className="tone-tabular mt-0.5 text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {t("14 项", "14")}
                    </div>
                  </div>
                  <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5">
                    <div className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("累计字数", "Words")}
                    </div>
                    <div className="tone-tabular mt-0.5 text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {t("3,840 字", "3,840")}
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
                <div
                  aria-hidden="true"
                  className="tone-optical-grid pointer-events-none absolute inset-0 opacity-55"
                />
                <p className="relative text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                  {t(
                    "正文卡片透出底层网格线条时，背景会直接干扰阅读。",
                    "Letting grid lines bleed through reading cards distracts the eye."
                  )}
                </p>
              </div>
            </div>
          }
        />
      );

    case "single-focus-restraint":
      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={frontLabel}
          backLabel={backLabel}
          frontContent={
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  ToneNote v1.4
                </div>
                <div className="mt-1 inline-flex items-center gap-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-accent-ink)]">
                  {issuePublished ? (
                    <Check
                      size={14}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertTriangle
                      size={14}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {issuePublished
                      ? t("已推送给 1,482 位订阅者", "Sent to 1,482 subscribers")
                      : t("1 项变更记录待核对", "1 release note item to verify")}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <ToneButton variant="ghost" size="sm" onClick={() => setIssuePublished(false)}>
                  {t("查看变更", "View diff")}
                </ToneButton>
                <ToneButton
                  variant={issuePublished ? "secondary" : "primary"}
                  size="sm"
                  onClick={() => setIssuePublished((v) => !v)}
                >
                  {issuePublished ? t("已发布", "Published") : t("发布 v1.4", "Publish v1.4")}
                </ToneButton>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  ToneNote v1.4
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <ToneBadge tone="info">{t("已构建", "Built")}</ToneBadge>
                  <ToneBadge tone="warning">{t("1 项待核", "1 check")}</ToneBadge>
                  <ToneBadge tone="success">{t("测试通过", "Tests pass")}</ToneBadge>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <ToneButton variant="primary" size="xs">
                  {t("发送通知", "Notify team")}
                </ToneButton>
                <ToneButton variant="primary" size="xs">
                  {t("发布版本", "Publish")}
                </ToneButton>
                <ToneButton variant="primary" size="xs">
                  {t("导出包", "Export zip")}
                </ToneButton>
              </div>
            </div>
          }
        />
      );

    case "recognition-and-clarity":
      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={frontLabel}
          backLabel={backLabel}
          frontContent={
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("页面版式", "Page layout")}
                </span>
                <ToneSegmentedControl<"standard" | "compact" | "spacious">
                  size="sm"
                  locale={locale}
                  ariaLabel={t("选择页面版式", "Choose page layout")}
                  value={pickedLayout}
                  onChange={(val) => {
                    setPickedLayout(val);
                    setSavedLayout(false);
                  }}
                  options={[
                    { value: "compact", label: t("紧凑", "Compact") },
                    { value: "standard", label: t("标准", "Default") },
                    { value: "spacious", label: t("舒展", "Spacious") },
                  ]}
                />
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("切换后仅影响当前阅读视图。", "Applies only to this reading view.")}
                </span>
                <ToneButton
                  variant={savedLayout ? "secondary" : "primary"}
                  size="sm"
                  onClick={() => setSavedLayout((v) => !v)}
                >
                  {savedLayout ? (
                    <>
                      <Check
                        size={14}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                      <span>{t("已保存版式", "Saved")}</span>
                    </>
                  ) : (
                    <span>{t("保存版式", "Save layout")}</span>
                  )}
                </ToneButton>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-3">
              <div>
                <div className="text-[length:calc(12px*var(--tone-font-scale,1))] tracking-[0.06em] text-[var(--tone-ink-muted)] line-through decoration-[var(--tone-border-strong)]">
                  {t("01 · 版式配置面板", "01 · LAYOUT SETTINGS")}
                </div>
                <div className="mt-1 text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("版式设置", "Layout settings")}
                </div>
                <div className="mt-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] line-through decoration-[var(--tone-border-strong)]">
                  {t("在这里配置您的版式偏好选项", "Configure your layout preferences here")}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ToneInput
                  size="sm"
                  disabled
                  value=""
                  placeholder={t("输入版式代码 (1-3)", "Enter layout code (1-3)")}
                  aria-label={t("反例：版式代码输入", "Avoid: opaque layout code input")}
                  className="flex-1"
                />
                <ToneButton variant="secondary" size="sm">
                  {t("提交", "Submit")}
                </ToneButton>
              </div>
            </div>
          }
        />
      );

    case "consistency-and-conventions":
      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={frontLabel}
          backLabel={backLabel}
          frontContent={
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                  ⌘K
                </kbd>
                <span>{t("全局搜索", "Search")}</span>
                <span aria-hidden="true" className="text-[var(--tone-ink-muted)]">
                  ·
                </span>
                <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                  Esc
                </kbd>
                <span>{t("关闭浮层", "Dismiss")}</span>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
                <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("左次右主，移出和删除区分开", "Secondary left, primary right")}
                </span>
                <div className="flex items-center gap-2">
                  <ToneButton variant="ghost" size="xs">
                    {t("取消", "Cancel")}
                  </ToneButton>
                  <ToneButton variant="destructive" size="xs">
                    {t("彻底删除", "Delete permanently")}
                  </ToneButton>
                </div>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2">
                <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  {t("A 页弹窗", "Dialog A")}
                </span>
                <div className="flex items-center gap-1.5">
                  <ToneButton variant="primary" size="xs">
                    {t("确认移除", "Confirm")}
                  </ToneButton>
                  <ToneButton variant="ghost" size="xs">
                    {t("取消", "Cancel")}
                  </ToneButton>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2">
                <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  {t("B 页弹窗", "Dialog B")}
                </span>
                <div className="flex items-center gap-1.5">
                  <ToneButton variant="ghost" size="xs">
                    {t("关闭", "Close")}
                  </ToneButton>
                  <ToneButton variant="destructive" size="xs">
                    {t("删除条目", "Delete")}
                  </ToneButton>
                </div>
              </div>
            </div>
          }
        />
      );

    case "responsive-feedback": {
      const formatted = formatReadingClock(clockTicks);
      const timerButton = (
        <ToneButton
          variant={clockRunning ? "secondary" : "primary"}
          size="xs"
          onClick={() => setClockRunning((v) => !v)}
        >
          {clockRunning ? (
            <>
              <Pause
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
              <span>{t("暂停", "Pause")}</span>
            </>
          ) : (
            <>
              <Play
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
              <span>{t("计时", "Timer")}</span>
            </>
          )}
        </ToneButton>
      );

      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={t("160ms · 等宽", "160ms · Tabular")}
          backLabel={t("520ms · 比例", "520ms · Proportional")}
          extraControl={timerButton}
          frontContent={
            <div className="space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("侧边批注 #04", "Margin note #04")}
                  </span>
                  <ToneButton variant="primary" size="xs" onClick={() => setFastOpen((v) => !v)}>
                    {fastOpen ? t("收起批注", "Hide note") : t("展开批注", "Toggle note")}
                  </ToneButton>
                </div>
                <div className="relative h-9 overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-1 ring-1 ring-[var(--tone-border)] ring-inset">
                  <div
                    style={{
                      transitionProperty: "transform",
                      transitionDuration: instantLike ? "0ms" : fastOpen ? "160ms" : "110ms",
                      transitionTimingFunction: fastOpen
                        ? "var(--tone-ease-out)"
                        : "var(--tone-ease-exit)",
                      transform: fastOpen ? "translateX(100%)" : "translateX(0%)",
                    }}
                    className="flex h-full w-1/2 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-on-primary)]"
                  >
                    {fastOpen ? t("已展开", "Open") : t("已收起", "Closed")}
                  </div>
                </div>
              </div>

              <div className="flex items-baseline justify-between border-t border-[var(--tone-border-subtle)] pt-3">
                <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  tabular-nums
                </span>
                <span className="tone-tabular text-[length:calc(24px*var(--tone-font-scale,1))] leading-none font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  {formatted}
                </span>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("侧边批注 #04", "Margin note #04")}
                  </span>
                  <ToneButton variant="secondary" size="xs" onClick={() => setSlowOpen((v) => !v)}>
                    {slowOpen ? t("收起批注", "Hide note") : t("展开批注", "Toggle note")}
                  </ToneButton>
                </div>
                <div className="relative h-9 overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-1 ring-1 ring-[var(--tone-border)] ring-inset">
                  <div
                    style={{
                      transitionProperty: "transform",
                      transitionDuration: instantLike ? "0ms" : "520ms",
                      transitionTimingFunction: "ease-in-out",
                      transform: slowOpen ? "translateX(100%)" : "translateX(0%)",
                    }}
                    className="flex h-full w-1/2 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-on-primary)]"
                  >
                    {slowOpen ? t("已展开", "Open") : t("已收起", "Closed")}
                  </div>
                </div>
              </div>

              <div className="flex items-baseline justify-between border-t border-[var(--tone-border)] pt-3">
                <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  proportional-nums
                </span>
                <span
                  style={{ fontVariantNumeric: "proportional-nums" }}
                  className="text-[length:calc(24px*var(--tone-font-scale,1))] leading-none font-semibold text-[var(--tone-ink)]"
                >
                  {formatted}
                </span>
              </div>
            </div>
          }
        />
      );
    }

    case "forgiving-recovery":
      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={frontLabel}
          backLabel={backLabel}
          frontContent={
            archivedNote ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
                <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  {t("已归档「v1.4 更新日志草稿」", "Archived 'v1.4 changelog draft'")}
                </span>
                <ToneButton variant="secondary" size="xs" onClick={() => setArchivedNote(false)}>
                  <RotateCcw
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                  <span>{t("撤销", "Undo")}</span>
                </ToneButton>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <span className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("v1.4 更新日志草稿", "v1.4 changelog draft")}
                </span>
                <ToneButton variant="primary" size="xs" onClick={() => setArchivedNote(true)}>
                  <Archive
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                  <span>{t("归档", "Archive")}</span>
                </ToneButton>
              </div>
            )
          }
          backContent={
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("v1.4 更新日志草稿", "v1.4 changelog draft")}
                </span>
                <ToneButton
                  variant="secondary"
                  size="xs"
                  onClick={() => setNagConfirmOpen((v) => !v)}
                >
                  {t("归档", "Archive")}
                </ToneButton>
              </div>
              {nagConfirmOpen ? (
                <div className="space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3">
                  <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("确定要归档这条草稿吗？", "Are you sure you want to archive?")}
                  </div>
                  <div className="flex justify-end gap-2">
                    <ToneButton variant="ghost" size="xs" onClick={() => setNagConfirmOpen(false)}>
                      {t("取消", "Cancel")}
                    </ToneButton>
                    <ToneButton
                      variant="primary"
                      size="xs"
                      onClick={() => setNagConfirmOpen(false)}
                    >
                      {t("确定", "OK")}
                    </ToneButton>
                  </div>
                </div>
              ) : null}
            </div>
          }
        />
      );

    case "accessible-by-default":
    default:
      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={frontLabel}
          backLabel={backLabel}
          frontContent={
            <div className="space-y-3">
              <form
                className="flex items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const trimmed = noteInput.trim();
                  if (!trimmed) return;
                  setSavedNotes((prev) => [trimmed, ...prev].slice(0, 2));
                  setNoteInput("");
                  setImeGuardNote(false);
                }}
              >
                <ToneInput
                  size="md"
                  locale={locale}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && e.nativeEvent.isComposing) {
                      setImeGuardNote(true);
                      e.preventDefault();
                    }
                  }}
                  placeholder={t("写一条待办，回车保存…", "Add a quick note, press Enter…")}
                  aria-label={t("待办输入框", "Quick note input")}
                  className="min-h-[44px] flex-1"
                />
                <ToneButton
                  type="submit"
                  variant="primary"
                  size="md"
                  className="min-h-[44px] shrink-0"
                >
                  {t("保存", "Save")}
                </ToneButton>
              </form>
              <div className="space-y-1 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {imeGuardNote ? (
                  <div className="text-[var(--tone-accent-ink)]">
                    {t(
                      "检测到中文输入法正在选词，等组词完成后再提交。",
                      "IME composition detected; waiting until you confirm the phrase."
                    )}
                  </div>
                ) : null}
                <div className="truncate text-[var(--tone-ink-secondary)]">
                  {t("最近一条：", "Latest: ")}
                  {savedNotes[0]}
                </div>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5">
                <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  {t("手机按钮仅 28px 高", "28px mobile tap target")}
                </span>
                <div
                  aria-hidden="true"
                  className="tone-tabular inline-flex h-[28px] items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-2.5 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                >
                  28 px
                </div>
              </div>
              <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                <div className="font-medium text-[var(--tone-ink)]">
                  {t("未处理中文输入法选词回车", "Unguarded CJK IME Enter")}
                </div>
                <div className="mt-1 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t(
                    "想打「提交」，按回车选词时发出了「tijiao」",
                    "Pressing Enter to confirm a CJK phrase submits raw pinyin"
                  )}
                </div>
              </div>
            </div>
          }
        />
      );
  }
}

/* ==========================================================================
 * Single Chapter Block
 * ========================================================================== */

function PrincipleEssayChapter({
  principle,
  locale,
}: {
  principle: TonePrinciple;
  locale: Locale;
}) {
  const t = useLocaleCopy("system-brand", locale);
  const copy = PRINCIPLE_ESSAY_COPY[principle.id];
  const orderNum = String(principle.index + 1).padStart(2, "0");
  const title = t(principle.zhName, principle.enName);

  return (
    <article
      id={principle.id}
      data-system-toc={`${orderNum} ${title}`}
      className="scroll-mt-24 border-t border-[var(--tone-border-subtle)] pt-10 sm:pt-12"
    >
      <header className="max-w-[66ch] space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="tone-tabular text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
              {orderNum}
            </span>
            <h3 className="tone-display-heading text-[length:calc(22px*var(--tone-font-scale,1))] leading-[1.24] text-[var(--tone-ink)] sm:text-[length:calc(25px*var(--tone-font-scale,1))]">
              {title}
            </h3>
          </div>

          {copy.deepDiveSlug && copy.deepDiveZh && copy.deepDiveEn ? (
            <Link
              to={getLocalizedSystemTopicRoute(locale)}
              params={{ topic: copy.deepDiveSlug }}
              className="tone-focus inline-flex items-center gap-0.5 rounded-[var(--tone-radius-sm)] text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>{t(copy.deepDiveZh, copy.deepDiveEn)}</span>
              <ArrowUpRight
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </div>

        <p className="text-[length:calc(16.5px*var(--tone-font-scale,1))] leading-[1.58] font-medium text-[var(--tone-ink)] sm:text-[length:calc(17.5px*var(--tone-font-scale,1))]">
          {t(copy.zhThesis, copy.enThesis)}
        </p>
      </header>

      <p className="mt-3 max-w-[66ch] text-[length:calc(15px*var(--tone-font-scale,1))] leading-[1.82] text-[var(--tone-ink-secondary)]">
        {t(copy.zhBody, copy.enBody)}
      </p>

      <div className="mt-6">
        <PrincipleFigure principleId={principle.id} locale={locale} />
      </div>
    </article>
  );
}

/* ==========================================================================
 * Main Principles Topic
 * ========================================================================== */

export function PrinciplesTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const [extraDocs, setExtraDocs] = React.useState(0);

  const part1 = TONE_P0_PRINCIPLES.slice(0, 3);
  const part2 = TONE_P0_PRINCIPLES.slice(3, 6);
  const part3 = TONE_P1_PRINCIPLES;

  const workspaceRows = [
    ...(extraDocs > 0
      ? [
          {
            title: t("未命名文档 {extraDocs}", "Untitled doc {extraDocs}", { extraDocs }),
            meta: t("1 分钟前", "1m ago"),
            active: true,
          },
        ]
      : []),
    {
      title: t("v1.4 发布清单", "v1.4 release checklist"),
      meta: t("12 分钟前", "12m ago"),
      active: true,
    },
    {
      title: t("移动端输入框适配", "Mobile input sizing notes"),
      meta: t("昨天", "Yesterday"),
      active: true,
    },
    {
      title: t("用户访谈记录", "User interview notes"),
      meta: t("3 天前", "3d ago"),
      active: false,
    },
  ].slice(0, 3);

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-bg",
      value: "#ffffff / #0a0a0b",
      note: t("纯净中性页面底色", "Pure-neutral page ground"),
      swatch: "var(--tone-bg)",
    },
    {
      token: "--tone-ink",
      value: "#09090b / #fafafa",
      note: t("主文字墨色", "Primary ink"),
      swatch: "var(--tone-ink)",
    },
    {
      token: "--tone-accent",
      value: "#09090b / #fafafa",
      note: t("纯墨默认强调色（可切换 6 组预设）", "Pure ink default accent (6 presets)"),
      swatch: "var(--tone-accent)",
    },
    {
      token: "TONE_PRINCIPLES",
      value: `${TONE_P0_PRINCIPLES.length} P0 + ${TONE_P1_PRINCIPLES.length} P1`,
      note: t("@tonenote/core 10 条设计原则单一真源", "Single source of 10 principles"),
    },
    {
      token: "TONE_BRAND_HOUSE",
      value: TONE_BRAND_HOUSE.systemName,
      note: t("品牌名称常量", "Brand name constant"),
    },
  ];

  return (
    <div className="min-w-0 space-y-12 sm:space-y-14">
      <p className="max-w-[66ch] text-[length:calc(16.5px*var(--tone-font-scale,1))] leading-[1.75] text-[var(--tone-ink-secondary)]">
        {t(
          "好用的界面讲究耐看和省心。下面每张示例卡片默认展示推荐做法，点一下整张卡片就能翻到背面看反例。",
          "Good software stays comfortable hour after hour. Each card below shows the recommended design on the front; click the card to flip it over and inspect the counterexample."
        )}
      </p>

      {/* Part I — Structure (01–03) */}
      <section
        id="supreme-principles"
        data-system-toc={t("结构取舍 · 01–03", "Structure · 01–03")}
        className="scroll-mt-24 space-y-10 sm:space-y-12"
      >
        <div className="max-w-[66ch] space-y-1.5 border-l-2 border-[var(--tone-accent)] pl-4">
          <h2 className="tone-display-heading text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.25] text-[var(--tone-ink)] sm:text-[length:calc(22px*var(--tone-font-scale,1))]">
            {t("结构取舍（01–03）", "Structure (01–03)")}
          </h2>
          <p className="text-[length:calc(14.5px*var(--tone-font-scale,1))] leading-[1.75] text-[var(--tone-ink-secondary)]">
            {t(
              "先定删、分、藏三件事，再动手调样式。",
              "Decide what to cut, separate, and fold away before styling."
            )}
          </p>
        </div>

        <div className="space-y-12 sm:space-y-14">
          {part1.map((principle) => (
            <PrincipleEssayChapter key={principle.id} principle={principle} locale={locale} />
          ))}
        </div>
      </section>

      {/* Part II — Visual Order (04–06) */}
      <section
        id="visual-order"
        data-system-toc={t("视觉与直觉 · 04–06", "Visual Order · 04–06")}
        className="scroll-mt-24 space-y-10 pt-2 sm:space-y-12"
      >
        <div className="max-w-[66ch] space-y-1.5 border-l-2 border-[var(--tone-accent)] pl-4">
          <h2 className="tone-display-heading text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.25] text-[var(--tone-ink)] sm:text-[length:calc(22px*var(--tone-font-scale,1))]">
            {t("视觉与直觉（04–06）", "Visual Order (04–06)")}
          </h2>
          <p className="text-[length:calc(14.5px*var(--tone-font-scale,1))] leading-[1.75] text-[var(--tone-ink-secondary)]">
            {t(
              "前六条优先级最高。装饰和清晰冲突时，先按这六条定。",
              "These first six rules take top priority whenever ornament conflicts with clarity."
            )}
          </p>
        </div>

        <div className="space-y-12 sm:space-y-14">
          {part2.map((principle) => (
            <PrincipleEssayChapter key={principle.id} principle={principle} locale={locale} />
          ))}
        </div>
      </section>

      {/* Part III — Interaction & Accessibility (07–10) */}
      <section
        id="craft-rules"
        data-system-toc={t("交互与易用 · 07–10", "Interaction · 07–10")}
        className="scroll-mt-24 space-y-10 pt-2 sm:space-y-12"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-l-2 border-[var(--tone-border-strong)] pl-4">
          <h2 className="tone-display-heading text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.25] text-[var(--tone-ink)] sm:text-[length:calc(22px*var(--tone-font-scale,1))]">
            {t("交互与易用（07–10）", "Interaction & Access (07–10)")}
          </h2>

          <div className="flex flex-wrap items-center gap-4 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium">
            <Link
              to={getLocalizedSystemTopicRoute(locale)}
              params={{ topic: "redlines" }}
              className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>{t("品质基准", "Craft Standards")}</span>
              <ArrowUpRight
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
            </Link>
            <Link
              to={getLocalizedAiRoute(locale)}
              className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>{t("52 项自动检查", "52 Auto Checks")}</span>
              <ArrowUpRight
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="space-y-12 sm:space-y-14">
          {part3.map((principle) => (
            <PrincipleEssayChapter key={principle.id} principle={principle} locale={locale} />
          ))}
        </div>
      </section>

      {/* Boundary — Showcase vs. Workspace Flip Card */}
      <section
        id="showcase-and-work"
        data-system-toc={t("边界 · 官网与工作台", "Boundary · Showcase & Workspace")}
        className="scroll-mt-24 space-y-6 border-t border-[var(--tone-border-subtle)] pt-10 sm:pt-12"
      >
        <div className="max-w-[66ch] space-y-2.5">
          <h2 className="tone-display-heading text-[length:calc(22px*var(--tone-font-scale,1))] leading-[1.24] text-[var(--tone-ink)] sm:text-[length:calc(25px*var(--tone-font-scale,1))]">
            {t("官网和工作台分开做", "Keep showcases and workspaces separate")}
          </h2>
          <p className="text-[length:calc(15px*var(--tone-font-scale,1))] leading-[1.82] text-[var(--tone-ink-secondary)]">
            {t(
              "官网可以留更大的字号和留白来介绍产品；每天高频使用的工作台要尽量紧凑，一打开就能干活。两边沿用同一套基础样式，排版密度各自按场景来。",
              "Marketing pages can use larger headings and open space to introduce a product, while daily workspaces stay compact so real work comes first. Both share the same tokens with distinct density."
            )}
          </p>
        </div>

        <TactileFlipCard
          locale={locale}
          frontLabel={t("官网", "Showcase")}
          backLabel={t("工作台", "Workspace")}
          minHeightClass="min-h-[268px]"
          frontContent={
            <div className="relative flex min-h-[196px] flex-col justify-between gap-6 overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-6 ring-1 ring-[var(--tone-border-subtle)] ring-inset">
              <div aria-hidden="true" className="tone-optical-grid absolute inset-0 opacity-60" />
              <div
                style={{ fontSize: "var(--tone-text-display-sm)" }}
                className="tone-display-heading relative z-10 pt-1 leading-[1.14] text-balance text-[var(--tone-ink)]"
              >
                {t("简约克制，聚焦内容", "Simple, calm, and focused.")}
              </div>

              <ToneGlass
                tier="floating"
                rounded="lg"
                className="relative z-10 flex items-center justify-between gap-3 px-4 py-3"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ToneMark className="h-7 w-7" variant="surface" />
                  <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {TONE_BRAND_HOUSE.systemName}
                  </span>
                </div>
                <ToneButton variant="primary" size="xs" render={<a href="#occams-razor" />}>
                  <span>{t("回到第 1 条", "Back to 01")}</span>
                  <ArrowUpRight className="size-3" />
                </ToneButton>
              </ToneGlass>
            </div>
          }
          backContent={
            <div className="flex min-h-[196px] flex-col justify-between rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("最近文档", "Recent docs")}
                </span>
                <ToneButton
                  variant="primary"
                  size="xs"
                  onClick={() => setExtraDocs((n) => (n >= 3 ? 0 : n + 1))}
                >
                  <Plus className="size-3" />
                  <span>{t("新建", "New")}</span>
                </ToneButton>
              </div>

              <div className="mt-4 space-y-3">
                {workspaceRows.map((row) => (
                  <div
                    key={row.title}
                    className="flex items-center justify-between gap-3 text-[length:calc(14px*var(--tone-font-scale,1))]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <FileText
                        size={14}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className={[
                          "shrink-0",
                          row.active ? "text-[var(--tone-accent)]" : "text-[var(--tone-ink-muted)]",
                        ].join(" ")}
                      />
                      <span className="truncate font-medium text-[var(--tone-ink)]">
                        {row.title}
                      </span>
                    </div>
                    <span className="shrink-0 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {row.meta}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          }
        />
      </section>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}
