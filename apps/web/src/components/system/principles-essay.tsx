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
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { Link } from "@tanstack/react-router";
import {
  TONE_BRAND_HOUSE,
  TONE_P0_PRINCIPLES,
  TONE_P1_PRINCIPLES,
  TONE_PALETTE_FAMILIES,
  TONE_TOTAL_AUDIT_RULE_COUNT,
  type Locale,
  type TonePrinciple,
  type TonePrincipleId,
} from "@tonenote/core";
import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  Calendar,
  Car,
  Check,
  ChevronDown,
  ChevronRight,
  CloudRain,
  FileText,
  Footprints,
  Globe,
  MapPin,
  Pause,
  Plane,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Share2,
  SkipBack,
  SkipForward,
  Ticket,
  TrainFront,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { RedlinesSection } from "@/components/system/group-brand";
import {
  SystemSpecFooter,
  type SystemTokenItem,
} from "@/components/system/system-stage-primitives";
import { getSystemTopic } from "@/components/system/system-topics";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { getLocalizedAiRoute, getLocalizedSystemTopicRoute } from "@/lib/locale-url";

/* ==========================================================================
 * 01 · Principles (设计原则) — 11 Core Principles with 4D Tactile Flip Cards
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
}

const PRINCIPLE_ESSAY_COPY: Record<TonePrincipleId, PrincipleEssayCopy> = {
  "occams-razor": {
    zhThesis: "拿掉后不影响理解和操作的，就不必放上去。",
    enThesis: "If removing an element leaves comprehension and action intact, leave it out.",
    zhBody:
      "标题前的图标框、凑数的「推荐」标签、把状态再复读一遍的底栏，都会分散注意力。把它们删掉，重点一眼就清楚。",
    enBody:
      "Boxed title icons, filler badges, and footer rows that repeat the same status all drain attention. Strip them away and what matters becomes obvious at a glance.",
  },
  "separation-of-concerns": {
    zhThesis: "一页只专心做好一件事，别让无关的事来打扰。",
    enThesis: "Let each page do one job well without unrelated noise.",
    zhBody:
      "查今天去哪玩时，上面压着租车促销，底下又挂着房费账单，脑子就得在几件事之间来回跳。行程归行程、住宿归住宿、开销归开销，分开摆清楚，用着才省心。",
    enBody:
      "Checking today's stops while a rental-car promo sits above and hotel bills sit below forces constant mental switching. Keep itinerary, lodging, and spending in separate views.",
    deepDiveSlug: "layout",
  },
  "progressive-disclosure": {
    zhThesis: "常用的摆在手边，不常用的收起来，系统能自己猜的就别吵人。",
    enThesis: "Keep daily choices handy, fold rare ones away, and stay quiet about defaults.",
    zhBody:
      "一进设置就横着一条「已自动切换东京时间」，下面还摊开保险单号、离线缓存一堆少用的项，想改个常用选项都费劲。常用的放外面，偶尔要填的点开再说。",
    enBody:
      "A banner announcing that Tokyo time was detected—followed by insurance IDs and cache knobs—gets in the way of a simple preference. Keep frequent controls up front and tuck rare details away.",
    deepDiveSlug: "settings",
  },
  "space-and-material": {
    zhThesis: "靠留白和对齐就能分出层次，正文铺实心底，毛玻璃只留给浮在上面的东西。",
    enThesis:
      "Group with space and alignment; keep reading panels solid and glass on floating bars.",
    zhBody:
      "外框套灰框再套描边小卡，页面一下就被线条切碎了。去掉多余套框，靠留白和细线分开就行；正文和数字老老实实放实心底上，毛玻璃只给真正浮在半空的导航条。",
    enBody:
      "Nested bordered boxes chop a screen into noisy frames. Drop the extra chrome, separate groups with space and hairlines on opaque surfaces, and save frosted glass for bars that truly float.",
    deepDiveSlug: "materials",
  },
  "single-focus-restraint": {
    zhThesis: "一块区域只突出一个主按钮，颜色留给真正要紧的地方。",
    enThesis: "Spotlight one primary button per section and save color for what truly matters.",
    zhBody:
      "九成纸面保持素净，黑白灰稳住文字和线条，一点颜色只留给最该点的按钮和真正的提醒。别把三个按钮全涂成一样重，不然谁都不知道先点哪个。",
    enBody:
      "Keep ninety percent of the view calm paper, nine percent neutral ink, and reserve color for one primary action or real alert—never three equally loud buttons fighting for the same click.",
    deepDiveSlug: "color",
  },
  "intuition-first": {
    zhThesis: "能靠设计和图标一眼点到的，就别用文字解释。",
    enThesis: "If layout or an icon lets people click on instinct, leave the explanation out.",
    zhBody:
      "好设计靠人的直觉，不需要附说明书。能用位置、样子和通用图标直接看懂的，就别再补一句说明；真要靠文字教用户怎么用，说明设计本身还没到位。",
    enBody:
      "Good controls work on instinct without a manual. Let placement, shape, and familiar icons do the talking; save words for concepts people cannot guess or actions with real risk.",
    deepDiveSlug: "icons",
  },
  "recognition-and-clarity": {
    zhThesis: "把选项直接摆出来让人选，按钮写清点下去会干嘛。",
    enThesis: "Put real choices in plain sight and name every button after what it does.",
    zhBody:
      "别让人靠记性去背代号，把可选的路线直接摆在眼前。也别在标题上头挂「01 · 路线配置」这类假大空眉标、底下再垫一句废话解释，按钮直接写「选定电车路线」。",
    enBody:
      "Show actual routes to pick instead of asking for memorized codes. Cut numbered eyebrows and filler subtitles, and label buttons with the exact action—like 'Use train route'.",
    deepDiveSlug: "writing",
  },
  "consistency-and-conventions": {
    zhThesis: "大家用顺手的快捷键照着用，站内按钮的位置和说法别前后打架。",
    enThesis:
      "Stick to familiar shortcuts and keep button order and wording consistent everywhere.",
    zhBody:
      "⌘K 搜景点、Esc 关弹窗这些顺手习惯直接沿用。自己产品里固定「左取消、右确认」，把随时能加回来的「移出今日」和找不回来的「彻底删除」分清楚，学一次就能通用全站。",
    enBody:
      "Honor habits everyone already knows—⌘K to search, Esc to close. Keep Cancel on the left and the main action on the right, and separate reversible 'Remove' from permanent 'Delete'.",
    deepDiveSlug: "keyboards",
  },
  "responsive-feedback": {
    zhThesis: "点下去立刻有回响，切换时锚点稳，动画收在 250ms 内，跳动的数字别乱晃。",
    enThesis:
      "Respond right away, keep active anchors steady, stay under 250ms, and stop live numbers from jittering.",
    zhBody:
      "展开动画拖半秒、数字随跳动左右发抖，手一快就觉得发卡、不稳。把展开收在 160ms、收起 110ms，容器顶对齐稳住锚点，倒计时用等宽数字稳如站牌。",
    enBody:
      "A half-second drawer or jittering countdown makes controls feel sluggish and shaky. Keep opens at 160ms and closes at 110ms, anchor switching panels at the top, and set ticking countdowns in tabular numerals.",
    deepDiveSlug: "motion",
  },
  "forgiving-recovery": {
    zhThesis: "能反悔的事直接办完再给「撤销」，真找不回来的才弹窗提醒。",
    enThesis:
      "Let reversible actions happen right away with Undo; save dialogs for permanent loss.",
    zhBody:
      "下午下雨不想逛「哲学之道」了，顺手划掉这种随时能加回来的小事，别弹窗拦着盘问，直接划掉递个「撤销」就好。只有清空整趟行程这种大事，才弹窗把后果讲清楚。",
    enBody:
      "Crossing off a rainy-day stop is easy to undo, so do it immediately and offer Undo instead of nagging. Reserve confirmation dialogs for permanent loss with clear consequences.",
    deepDiveSlug: "feedback",
  },
  "accessible-by-default": {
    zhThesis: "鼠标、键盘、手机单手点和中文输入法，都得一样顺手。",
    enThesis: "Mouse, keyboard, one-handed mobile taps, and CJK IME should all feel effortless.",
    zhBody:
      "白天强光和夜里深色都要看得清，键盘按 Tab 焦点框不丢，手机按钮至少留足 44px，中文输入法回车选词时别把拼音直接发出。",
    enBody:
      "Keep text legible in daylight and dark mode, show clear keyboard focus rings, give mobile taps at least 44px, and guard CJK IME Enter with isComposing so raw pinyin never submits early.",
    deepDiveSlug: "accessibility",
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

const FlipButtonModeContext = React.createContext<"labeled" | "peel">("labeled");
const FlipCardTitleContext = React.createContext<string>("");

function PaperPeelCornerButton({
  side,
  label,
  hintLabel,
  title,
  instantLike,
  onClick,
}: {
  side: "front" | "back";
  label: string;
  hintLabel: string;
  title: string;
  instantLike: boolean;
  onClick: () => void;
}) {
  const reactId = React.useId();
  const safeId = reactId.replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `tone-peel-${side}-${safeId}`;
  const isFront = side === "front";

  // Subtle folded corner pinned cleanly inside the intact G2 outer card radius
  // (no corner cutout punching through the border, zero CSS filter so preserve-3d stays crisp).
  const flapPath = "M 6 32 L 6 11 Q 6 6 11 6 L 32 6 Z";
  const flapEdgePath = "M 6 32 L 6 11 Q 6 6 11 6 L 32 6";
  const shadowOuterPath = "M 5.8 31.8 L 3.4 3.4 L 31.8 5.8 Z";
  const shadowInnerPath = "M 5.9 31.9 L 4.8 4.8 L 31.9 5.9 Z";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={title}
      data-flip-peel={side}
      className="group/peel tone-focus absolute end-0 bottom-0 z-10 inline-flex h-11 min-w-11 cursor-pointer items-end justify-end rounded-ss-[var(--tone-radius-md)] bg-transparent ps-3 focus-visible:outline-offset-[-3px]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none pe-8 pb-2.5 text-[length:calc(12px*var(--tone-font-scale,1))] leading-none font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] group-hover/peel:text-[var(--tone-ink)] group-focus-visible/peel:text-[var(--tone-ink)]"
      >
        {hintLabel}
      </span>
      {/* Mirror around the 28x28 box center in RTL so the SVG stays pinned inside the card edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute end-0 bottom-0 block size-[28px] rtl:-scale-x-100"
      >
        <svg
          viewBox="0 0 32 32"
          width={28}
          height={28}
          className={[
            "block size-[28px] origin-bottom-right",
            instantLike
              ? "scale-[0.94]"
              : "scale-[0.94] transition-transform duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] group-hover/peel:scale-[1.12] group-focus-visible/peel:scale-[1.12]",
          ].join(" ")}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: "var(--tone-bg-surface)" }} />
              <stop
                offset="58%"
                style={{
                  stopColor: isFront ? "var(--tone-bg-subtle)" : "var(--tone-bg-surface)",
                }}
              />
              <stop
                offset="100%"
                style={{
                  stopColor: "var(--tone-border-strong)",
                  stopOpacity: isFront ? 0.85 : 0.72,
                }}
              />
            </linearGradient>
          </defs>

          {/* Ambient crease shadow beneath the curled tab (solid scrim + fillOpacity for WebKit safety) */}
          <path d={shadowOuterPath} style={{ fill: "var(--tone-scrim)" }} fillOpacity={0.14} />
          <path d={shadowInnerPath} style={{ fill: "var(--tone-scrim)" }} fillOpacity={0.28} />

          {/* Curled paper back flap */}
          <path d={flapPath} style={{ fill: `url(#${gradId})` }} />

          {/* Crisp 1px physical paper edge */}
          <path
            d={flapEdgePath}
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeWidth={1}
            strokeLinejoin="round"
            style={{
              stroke: "var(--tone-border-strong)",
            }}
          />
        </svg>
      </span>
    </button>
  );
}

function TactileFlipCard({
  locale,
  frontLabel,
  backLabel,
  extraControl,
  frontContent,
  backContent,
  minHeightClass = "min-h-[176px]",
  align = "start",
}: {
  locale: Locale;
  frontLabel: string;
  backLabel: string;
  extraControl?: React.ReactNode;
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
  minHeightClass?: string;
  align?: "center" | "start";
}) {
  const flipButtonMode = React.useContext(FlipButtonModeContext);
  const contextTitle = React.useContext(FlipCardTitleContext);
  const isPeel = flipButtonMode === "peel";
  const showLabeledButton = flipButtonMode === "labeled";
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
    const target = e.target as HTMLElement | null;
    if (target?.closest(INTERACTIVE_SELECTOR)) {
      setTilt((prev) => (prev.rx === 0 && prev.ry === 0 ? prev : { rx: 0, ry: 0 }));
      return;
    }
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

  const frontAriaLabel = contextTitle
    ? `${contextTitle} · ${backLabel}: ${t("翻到反面", "Flip to back")}`
    : `${backLabel}: ${t("翻到反面", "Flip to back")}`;
  const backAriaLabel = contextTitle
    ? `${contextTitle} · ${frontLabel}: ${t("翻回正面", "Flip back to front")}`
    : `${frontLabel}: ${t("翻回正面", "Flip back to front")}`;

  const frontPeelButton = isPeel ? (
    <PaperPeelCornerButton
      side="front"
      label={frontAriaLabel}
      hintLabel={backLabel}
      title={t("翻到反面查看反例", "Flip to counterexample")}
      instantLike={instantLike}
      onClick={handleFlip}
    />
  ) : null;

  const backPeelButton = isPeel ? (
    <PaperPeelCornerButton
      side="back"
      label={backAriaLabel}
      hintLabel={frontLabel}
      title={t("翻回正面查看推荐", "Flip back to recommended")}
      instantLike={instantLike}
      onClick={handleFlip}
    />
  ) : null;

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
        "relative col-start-1 row-start-1 flex min-w-0 flex-col justify-between overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] transition-shadow duration-[var(--tone-dur-micro)]",
        isPeel ? "px-5 pt-6 pb-11 sm:px-6 sm:pt-7 sm:pb-11" : "p-5 sm:p-6",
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

      {extraControl || showLabeledButton ? (
        <div className="relative z-10 flex items-center justify-end gap-2">
          {extraControl}
          {showLabeledButton ? (
            <ToneButton
              variant="secondary"
              size="xs"
              onClick={handleFlip}
              aria-label={frontAriaLabel}
              className="tone-touch-target gap-1.5 rounded-[var(--tone-radius-pill)]"
            >
              <span>{backLabel}</span>
              <RotateCw
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className="shrink-0"
              />
            </ToneButton>
          ) : null}
        </div>
      ) : null}

      <div
        className={`relative z-10 min-w-0 cursor-auto select-text ${
          align === "start" ? "mb-auto" : "my-auto"
        } ${extraControl || showLabeledButton ? "pt-4" : ""}`}
      >
        {frontContent}
      </div>

      {frontPeelButton}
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
        "relative col-start-1 row-start-1 flex min-w-0 flex-col justify-between overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] transition-shadow duration-[var(--tone-dur-micro)]",
        isPeel ? "px-5 pt-6 pb-11 sm:px-6 sm:pt-7 sm:pb-11" : "p-5 sm:p-6",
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

      {extraControl || showLabeledButton ? (
        <div className="relative z-10 flex items-center justify-end gap-2">
          {extraControl}
          {showLabeledButton ? (
            <ToneButton
              variant="secondary"
              size="xs"
              onClick={handleFlip}
              aria-label={backAriaLabel}
              className="tone-touch-target gap-1.5 rounded-[var(--tone-radius-pill)]"
            >
              <RotateCcw
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className="shrink-0"
              />
              <span>{frontLabel}</span>
            </ToneButton>
          ) : null}
        </div>
      ) : null}

      <div
        className={`relative z-10 min-w-0 cursor-auto select-text ${
          align === "start" ? "mb-auto" : "my-auto"
        } ${extraControl || showLabeledButton ? "pt-4" : ""}`}
      >
        {backContent}
      </div>

      {backPeelButton}
    </div>
  );

  if (instantLike) {
    return (
      <div
        ref={cardRef}
        onClick={handleCardClick}
        className="group grid min-w-0 cursor-pointer select-none"
      >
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
      className="group min-w-0 cursor-pointer select-none"
    >
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={TILT_SPRING}
        style={{ transformStyle: "preserve-3d" }}
        className="min-w-0"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={FLIP_SPRING}
          onAnimationComplete={() => setIsFlipping(false)}
          style={{ transformStyle: "preserve-3d" }}
          className="grid min-w-0"
        >
          {frontFace}
          {backFace}
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ==========================================================================
 * 11 Interactive Double-Sided Flip Cards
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

  // 01 — Occam's Razor (Kyoto Trip · Night Before Departure)
  const [flightAlertOn, setFlightAlertOn] = React.useState(true);
  const [badFlightAlertOn, setBadFlightAlertOn] = React.useState(true);
  const [badLearnMoreOpen, setBadLearnMoreOpen] = React.useState(false);

  // 02 — Separation of Concerns (Kyoto Trip · Day 1)
  const [tripTab, setTripTab] = React.useState<"itinerary" | "stay" | "expenses">("itinerary");
  const [doorCodeOpen, setDoorCodeOpen] = React.useState(false);
  const [badCouponClaimed, setBadCouponClaimed] = React.useState(false);
  const [badDoorCodeOpen, setBadDoorCodeOpen] = React.useState(false);
  const [badExtraExpense, setBadExtraExpense] = React.useState(0);

  // 03 — Progressive Disclosure (Kyoto Trip · Travel Preferences)
  const [travelPace, setTravelPace] = React.useState<"transit" | "walk">("transit");
  const [advancedOpen, setAdvancedOpen] = React.useState(false);
  const [passportVal, setPassportVal] = React.useState("E4829****");
  const [badTravelPace, setBadTravelPace] = React.useState<"transit" | "walk">("transit");
  const [badFxMinutes, setBadFxMinutes] = React.useState<"15" | "60">("15");
  const [badVoiceOn, setBadVoiceOn] = React.useState(true);
  const [badPolicyId, setBadPolicyId] = React.useState("");

  // 05 — Single Focus & 90/9/1 (Kyoto Trip · Extend Machiya Stay)
  const [machiyaBooked, setMachiyaBooked] = React.useState(false);
  const [policyPreview, setPolicyPreview] = React.useState(false);
  const [badMachiyaAction, setBadMachiyaAction] = React.useState<
    "coupon" | "book" | "share" | null
  >(null);

  // 06 — Intuition First (Kyoto Trip · Audio Guide Controls)
  const [guidePlaying, setGuidePlaying] = React.useState(false);
  const [guideProgress, setGuideProgress] = React.useState(34);
  const [guideBookmarked, setGuideBookmarked] = React.useState(false);
  const [guideMuted, setGuideMuted] = React.useState(false);
  const [guideShared, setGuideShared] = React.useState(false);

  // 07 — Recognition & Clarity (Kyoto Trip · Route to Arashiyama)
  const [routeMode, setRouteMode] = React.useState<"train" | "walk" | "taxi">("train");
  const [routeSaved, setRouteSaved] = React.useState(false);
  const [badModeCode, setBadModeCode] = React.useState("");
  const [badModeFeedback, setBadModeFeedback] = React.useState<"idle" | "error" | "ok">("idle");

  // 07 — Consistency & Conventions (Kyoto Trip · Remove Stop vs Delete Trip)
  const [stopRemoved, setStopRemoved] = React.useState(false);
  const [stopKept, setStopKept] = React.useState(false);
  const [deleteWarning, setDeleteWarning] = React.useState(false);
  const [deleteBlocked, setDeleteBlocked] = React.useState(false);
  const [badStopDeleted, setBadStopDeleted] = React.useState(false);
  const [badTripRemoved, setBadTripRemoved] = React.useState(false);

  // 08 — Responsive Feedback (Kyoto Station · Randen Platform + Countdown)
  const [slowOpen, setSlowOpen] = React.useState(false);
  const [fastOpen, setFastOpen] = React.useState(false);
  const [clockRunning, setClockRunning] = React.useState(true);
  const [clockInView, setClockInView] = React.useState(false);
  const clockSectionRef = React.useRef<HTMLDivElement | null>(null);
  const [clockTicks, setClockTicks] = React.useState(25842); // 04:18.42
  React.useEffect(() => {
    if (principleId !== "responsive-feedback") return;
    const node = clockSectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setClockInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [principleId]);
  React.useEffect(() => {
    if (principleId !== "responsive-feedback" || !clockRunning || !clockInView || instantLike) {
      return;
    }
    const id = window.setInterval(() => {
      setClockTicks((prev) => (prev <= 10 ? 25842 : prev - 7));
    }, 110);
    return () => window.clearInterval(id);
  }, [principleId, clockRunning, clockInView, instantLike]);

  // 09 — Forgiving Recovery (Kyoto Trip · Rainy Afternoon Skip)
  const [nagConfirmOpen, setNagConfirmOpen] = React.useState(false);
  const [nagRemoved, setNagRemoved] = React.useState(false);
  const [skippedStop, setSkippedStop] = React.useState(false);

  // 10 — Accessible by Default (Kyoto Trip · Kamogawa Evening Journal)
  const [noteInput, setNoteInput] = React.useState("");
  const [savedNotes, setSavedNotes] = React.useState<string[]>(() => [
    t(
      "鸭川傍晚的风凉凉的，三条大桥边有人在弹吉他。",
      "Cool evening breeze along Kamogawa; someone is playing guitar by Sanjo Bridge."
    ),
  ]);
  const [imeGuardNote, setImeGuardNote] = React.useState(false);
  const [badNoteInput, setBadNoteInput] = React.useState("");
  const [badSavedNotes, setBadSavedNotes] = React.useState<string[]>(() => ["yachuanwanfeng"]);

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
                  {t("航班延误提醒", "Flight delay alerts")}
                </div>
                <div className="tone-tabular mt-1 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {flightAlertOn
                    ? t(
                        "CA927 · 明天 08:40 飞往京都（关西），变动时推送",
                        "CA927 · Tomorrow 08:40 to Kyoto (KIX), alert on changes"
                      )
                    : t("CA927 · 已暂停延误推送", "CA927 · Delay alerts paused")}
                </div>
              </div>
              <ToneSwitch
                checked={flightAlertOn}
                onCheckedChange={setFlightAlertOn}
                ariaLabel={t("正例：航班延误提醒", "Recommended: Flight delay alerts")}
              />
            </div>
          }
          backContent={
            <div className="rounded-[var(--tone-radius-md)] border-2 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-md)] sm:p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-info-border)] bg-[var(--tone-info-soft)] text-[var(--tone-info-ink)]">
                    <Plane
                      size={17}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {t("航班延误提醒", "Flight delay alerts")}
                      </span>
                      <ToneBadge tone="info">{t("出行必备", "Essential")}</ToneBadge>
                      <ToneBadge tone="warning">{t("推荐开启", "Recommended")}</ToneBadge>
                      <ToneBadge tone="success">{t("实时", "Live")}</ToneBadge>
                    </div>
                    <div className="mt-1 text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.5] text-[var(--tone-ink-muted)]">
                      {t(
                        "全天候智能守护您的每一次航班出行体验，让旅途更加安心无忧",
                        "Smart 24/7 protection keeping every flight smooth and worry-free"
                      )}
                    </div>
                  </div>
                </div>
                <ToneSwitch
                  checked={badFlightAlertOn}
                  onCheckedChange={setBadFlightAlertOn}
                  ariaLabel={t("反例：航班延误提醒", "Avoid: Flight delay alerts")}
                />
              </div>

              <div className="tone-tabular mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[var(--tone-border)] pt-2.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                <span>
                  {badFlightAlertOn
                    ? t(
                        "航班：CA927 · 状态：监控中 · 渠道：推送 · 策略：标准",
                        "Flight: CA927 · Status: Active · Channel: Push · Tier: Standard"
                      )
                    : t(
                        "航班：CA927 · 状态：已暂停 · 渠道：推送 · 策略：标准",
                        "Flight: CA927 · Status: Paused · Channel: Push · Tier: Standard"
                      )}
                </span>
                <button
                  type="button"
                  aria-expanded={badLearnMoreOpen}
                  onClick={() => setBadLearnMoreOpen((v) => !v)}
                  className="tone-focus inline-flex shrink-0 cursor-pointer items-center gap-0.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-info-ink)] hover:underline"
                >
                  <span>
                    {badLearnMoreOpen ? t("收起说明", "Hide") : t("查看说明", "Learn more")}
                  </span>
                  <ChevronRight
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className={
                      badLearnMoreOpen
                        ? "rotate-90 transition-transform duration-[var(--tone-dur-micro)]"
                        : "transition-transform duration-[var(--tone-dur-micro)]"
                    }
                  />
                </button>
              </div>
              {badLearnMoreOpen ? (
                <div className="mt-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-[length:calc(12px*var(--tone-font-scale,1))] leading-[1.55] text-[var(--tone-ink-muted)]">
                  {t(
                    "航班动态信息来源于第三方数据服务，如因天气、航司调度或网络延迟造成提示时间偏差，请以机场现场广播及航司官方通知为准。",
                    "Flight status data is provided by third-party feeds. In case of weather, airline rescheduling, or network delays, always follow official airport announcements."
                  )}
                </div>
              ) : null}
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
          align="start"
          frontContent={
            <div className="space-y-3.5">
              <ToneSegmentedControl<"itinerary" | "stay" | "expenses">
                size="sm"
                locale={locale}
                ariaLabel={t("切换旅程视图", "Switch trip view")}
                value={tripTab}
                onChange={setTripTab}
                options={[
                  { value: "itinerary", label: t("今日行程", "Today") },
                  { value: "stay", label: t("住宿", "Stay") },
                  { value: "expenses", label: t("开销", "Spending") },
                ]}
              />

              {tripTab === "itinerary" ? (
                <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-1">
                  <div className="flex items-center gap-3.5 py-2.5">
                    <img
                      src="/images/principles/kyoto-kiyomizu.webp"
                      alt={t("清水寺", "Kiyomizu-dera")}
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="h-[42px] w-[56px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                          {t("清水寺", "Kiyomizu-dera")}
                        </span>
                        <span className="tone-tabular shrink-0 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          09:30
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t("东山区 · 步行 12 分钟", "Higashiyama · 12m walk")}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3.5 py-2.5">
                    <img
                      src="/images/principles/kyoto-nanzenji.webp"
                      alt={t("南禅寺水路阁", "Nanzen-ji Aqueduct")}
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="h-[42px] w-[56px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                          {t("南禅寺水路阁", "Nanzen-ji Aqueduct")}
                        </span>
                        <span className="tone-tabular shrink-0 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          14:00
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t("左京区 · 地铁东西线", "Sakyo · Tozai Line")}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3.5 py-2.5">
                    <img
                      src="/images/principles/kyoto-kamogawa.webp"
                      alt={t("鸭川晚步", "Kamogawa River walk")}
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="h-[42px] w-[56px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                          {t("鸭川晚步", "Kamogawa River walk")}
                        </span>
                        <span className="tone-tabular shrink-0 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          17:30
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t("三条大桥南岸 · 看日落", "Sanjo Bridge · Sunset")}
                      </div>
                    </div>
                  </div>
                </div>
              ) : tripTab === "stay" ? (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3.5">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <img
                      src="/images/principles/kyoto-machiya.webp"
                      alt={t("鸭川町屋 · 二楼和室", "Kamogawa Machiya · 2F Tatami")}
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="h-[48px] w-[64px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        {t("鸭川町屋 · 二楼和室", "Kamogawa Machiya · 2F Tatami")}
                      </div>
                      <div className="tone-tabular mt-1 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t(
                          "10 月 14–16 日（2 晚）· 15:00 后入住",
                          "Oct 14–16 (2 nights) · Check-in 15:00"
                        )}
                      </div>
                    </div>
                  </div>
                  <ToneButton
                    variant="secondary"
                    size="xs"
                    onClick={() => setDoorCodeOpen((v) => !v)}
                  >
                    {doorCodeOpen ? (
                      <span className="tone-tabular font-mono">
                        {t("门锁密码 4829#", "Door code 4829#")}
                      </span>
                    ) : (
                      <span>{t("查看门锁密码", "Door code")}</span>
                    )}
                  </ToneButton>
                </div>
              ) : (
                <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-1 text-[length:calc(14px*var(--tone-font-scale,1))]">
                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <span className="inline-flex min-w-0 items-center gap-2 font-medium text-[var(--tone-ink)]">
                      <TrainFront
                        size={14}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className="shrink-0 text-[var(--tone-ink-muted)]"
                      />
                      <span className="truncate">
                        {t("关西特快 HARUKA", "HARUKA Airport Express")}
                      </span>
                    </span>
                    <span className="tone-tabular shrink-0 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      ¥1,800
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <span className="inline-flex min-w-0 items-center gap-2 font-medium text-[var(--tone-ink)]">
                      <Ticket
                        size={14}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className="shrink-0 text-[var(--tone-ink-muted)]"
                      />
                      <span className="truncate">
                        {t("清水寺门票与抹茶", "Kiyomizu-dera & matcha")}
                      </span>
                    </span>
                    <span className="tone-tabular shrink-0 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      ¥1,150
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    <span>{t("今日已花", "Spent today")}</span>
                    <span className="tone-tabular font-medium text-[var(--tone-ink)]">¥2,950</span>
                  </div>
                </div>
              )}
            </div>
          }
          backContent={
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-warning-border)] bg-[var(--tone-warning-soft)] px-3 py-2 text-[length:calc(12.5px*var(--tone-font-scale,1))]">
                <span className="font-medium text-[var(--tone-warning-ink)]">
                  {t(
                    "限时特惠：京都自驾租车 8 折含全险",
                    "Promo: 20% off Kyoto rental cars with insurance"
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => setBadCouponClaimed(true)}
                  className="tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-warning)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-warning-ink)]"
                >
                  {badCouponClaimed ? t("已领取", "Claimed") : t("立即领券", "Claim")}
                </button>
              </div>
              <div className="divide-y divide-[var(--tone-border)] rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3">
                <div className="flex items-center gap-2.5 py-1.5">
                  <img
                    src="/images/principles/kyoto-kiyomizu.webp"
                    alt={t("清水寺", "Kiyomizu-dera")}
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="h-[30px] w-[40px] shrink-0 rounded-[var(--tone-radius-sm)] object-cover"
                  />
                  <span className="min-w-0 flex-1 truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                    {t("清水寺", "Kiyomizu-dera")}
                  </span>
                  <span className="tone-tabular shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    09:30
                  </span>
                </div>
                <div className="flex items-center gap-2.5 py-1.5">
                  <img
                    src="/images/principles/kyoto-nanzenji.webp"
                    alt={t("南禅寺水路阁", "Nanzen-ji Aqueduct")}
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="h-[30px] w-[40px] shrink-0 rounded-[var(--tone-radius-sm)] object-cover"
                  />
                  <span className="min-w-0 flex-1 truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                    {t("南禅寺水路阁", "Nanzen-ji Aqueduct")}
                  </span>
                  <span className="tone-tabular shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    14:00
                  </span>
                </div>
                <div className="flex items-center gap-2.5 py-1.5">
                  <img
                    src="/images/principles/kyoto-kamogawa.webp"
                    alt={t("鸭川晚步", "Kamogawa River walk")}
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="h-[30px] w-[40px] shrink-0 rounded-[var(--tone-radius-sm)] object-cover"
                  />
                  <span className="min-w-0 flex-1 truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                    {t("鸭川晚步", "Kamogawa River walk")}
                  </span>
                  <span className="tone-tabular shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    17:30
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 py-1.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                <span className="truncate">
                  {t("入住：鸭川町屋 15:00 后办理", "Check-in: Kamogawa Machiya after 15:00")}
                </span>
                <button
                  type="button"
                  onClick={() => setBadDoorCodeOpen((v) => !v)}
                  className="tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-2 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                >
                  {badDoorCodeOpen ? "4829#" : t("门锁密码", "Door code")}
                </button>
              </div>
              <div className="tone-tabular flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 py-1.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                <span>
                  {t("今日花费 ¥{spent} / 预算 ¥8,000", "Spent ¥{spent} / ¥8,000 budget", {
                    spent: (2950 + badExtraExpense).toLocaleString("en-US"),
                  })}
                </span>
                <button
                  type="button"
                  onClick={() => setBadExtraExpense((v) => v + 500)}
                  className="tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-2 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                >
                  {t("记一笔 +¥500", "Add +¥500")}
                </button>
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
          align="start"
          frontContent={
            <div className="space-y-3.5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("出行偏好", "Getting around")}
                  </span>
                  <ToneSegmentedControl<"transit" | "walk">
                    size="sm"
                    locale={locale}
                    ariaLabel={t("选择出行偏好", "Choose travel preference")}
                    value={travelPace}
                    onChange={setTravelPace}
                    options={[
                      {
                        value: "transit",
                        icon: (
                          <TrainFront
                            size={13}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            aria-hidden="true"
                          />
                        ),
                        label: t("电车优先", "Transit first"),
                      },
                      {
                        value: "walk",
                        icon: (
                          <Footprints
                            size={13}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            aria-hidden="true"
                          />
                        ),
                        label: t("步行优先", "Walk more"),
                      },
                    ]}
                  />
                </div>
                <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {travelPace === "transit"
                    ? t(
                        "明天去岚山 · 约 28 分钟，少走路",
                        "Arashiyama tomorrow · ~28 min, less walking"
                      )
                    : t(
                        "明天去岚山 · 约 46 分钟，顺路逛小巷",
                        "Arashiyama tomorrow · ~46 min via side lanes"
                      )}
                </div>
              </div>

              <div className="border-t border-[var(--tone-border-subtle)] pt-3">
                <button
                  type="button"
                  aria-expanded={advancedOpen}
                  onClick={() => setAdvancedOpen((v) => !v)}
                  className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] py-1 text-left text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                >
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <FileText
                      size={14}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="shrink-0 text-[var(--tone-ink-muted)]"
                    />
                    <span className="truncate">
                      {t("证件与应急信息（护照 / 保险）", "Documents & emergency info")}
                    </span>
                  </span>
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

                <ToneCollapse open={advancedOpen} innerClassName="space-y-2.5 pt-2.5">
                  <ToneInput
                    size="sm"
                    locale={locale}
                    value={passportVal}
                    onChange={(e) => setPassportVal(e.target.value)}
                    aria-label={t("护照号", "Passport number")}
                    placeholder="E4829****"
                  />
                  <div className="tone-tabular flex items-center justify-between text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    <span>{t("境外险保单", "Travel insurance")}</span>
                    <span className="font-mono text-[var(--tone-ink-secondary)]">JP-2026-8841</span>
                  </div>
                </ToneCollapse>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-info-border)] bg-[var(--tone-info-soft)] px-3 py-2 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-info-ink)]">
                <Globe
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span className="truncate">
                  {t(
                    "已自动匹配：东京时间 UTC+9 · 日元 (JPY) · 跟随系统外观",
                    "Auto-detected: Tokyo UTC+9 · JPY · System theme"
                  )}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("出行偏好", "Getting around")}
                </span>
                <ToneSegmentedControl<"transit" | "walk">
                  size="sm"
                  locale={locale}
                  ariaLabel={t("反例：选择出行偏好", "Avoid: travel preference")}
                  value={badTravelPace}
                  onChange={setBadTravelPace}
                  options={[
                    { value: "transit", label: t("电车优先", "Transit first") },
                    { value: "walk", label: t("步行优先", "Walk more") },
                  ]}
                />
              </div>
              <div className="tone-tabular grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-[length:calc(12px*var(--tone-font-scale,1))]">
                  <span className="text-[var(--tone-ink-secondary)]">
                    {t("汇率刷新频率", "FX refresh")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setBadFxMinutes((v) => (v === "15" ? "60" : "15"))}
                    className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-1.5 py-0.5 text-[var(--tone-ink)]"
                  >
                    {badFxMinutes === "15" ? "15m" : "60m"}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-[length:calc(12px*var(--tone-font-scale,1))]">
                  <span className="text-[var(--tone-ink-secondary)]">
                    {t("导航语音播报", "Voice guide")}
                  </span>
                  <ToneSwitch
                    checked={badVoiceOn}
                    onCheckedChange={setBadVoiceOn}
                    ariaLabel={t("导航语音播报", "Voice guide")}
                  />
                </div>
                <ToneInput
                  size="sm"
                  locale={locale}
                  value={badPolicyId}
                  onChange={(e) => setBadPolicyId(e.target.value)}
                  placeholder={t("境外险保单号", "Insurance policy ID")}
                  aria-label={t("境外险保单号", "Insurance policy ID")}
                />
                <ToneInput
                  size="sm"
                  disabled
                  value=""
                  placeholder={t("同行人紧急联系", "Companion contact")}
                  aria-label={t("同行人紧急联系", "Companion contact")}
                />
              </div>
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
              <div className="relative aspect-[16/9] max-h-[260px] w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]">
                <img
                  src="/images/principles/kyoto-lane.webp"
                  alt={t("午后的京都东山石坂小径", "Quiet stone lane in Higashiyama, Kyoto")}
                  width={960}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_62%]"
                />
                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-start">
                  <ToneGlass
                    tier="floating"
                    rounded="pill"
                    className="inline-flex items-center gap-1.5 px-3 py-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
                  >
                    <MapPin
                      size={12}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                    <span className="tone-tabular">
                      {t("下一站 · 南禅寺水路阁 · 14:00", "Next · Nanzen-ji · 14:00")}
                    </span>
                  </ToneGlass>
                </div>
              </div>

              <div className="grid grid-cols-2 divide-x divide-[var(--tone-border)]">
                <div className="pe-4">
                  <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("已走行程", "Stops visited")}
                  </div>
                  <div className="tone-tabular mt-1 text-[length:calc(21px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    <bdi dir="ltr">{t("5 / 12 处", "5 / 12")}</bdi>
                  </div>
                </div>
                <div className="ps-5">
                  <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("剩余预算", "Budget left")}
                  </div>
                  <div className="tone-tabular mt-1 text-[length:calc(21px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    ¥5,050
                  </div>
                </div>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-3">
              <div className="relative aspect-[16/9] max-h-[260px] w-full overflow-hidden rounded-[var(--tone-radius-md)] border-2 border-[var(--tone-border-strong)] shadow-[var(--tone-shadow-md)]">
                <img
                  src="/images/principles/kyoto-lane.webp"
                  alt=""
                  aria-hidden="true"
                  width={960}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_58%]"
                />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <ToneGlass
                    tier="floating"
                    rounded="md"
                    className="w-full max-w-[92%] border border-[var(--tone-border-strong)] p-3.5 text-[var(--tone-ink)] shadow-[var(--tone-shadow-md)]"
                  >
                    <p className="text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.6] font-medium">
                      {t(
                        "午后沿石坂走过二年坂，路过茶屋歇脚喝了碗抹茶，傍晚再去鸭川看日落。明天记得早起去岚山坐小火车。",
                        "Walked down Ninenzaka after lunch, stopped for matcha at a teahouse, then headed to Kamogawa for sunset. Catch the early train to Arashiyama tomorrow."
                      )}
                    </p>
                  </ToneGlass>
                </div>
              </div>

              <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
                <div className="grid grid-cols-2 gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-2">
                  <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
                    <div className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("已走行程", "Stops visited")}
                    </div>
                    <div className="tone-tabular mt-0.5 text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      <bdi dir="ltr">{t("5 / 12 处", "5 / 12")}</bdi>
                    </div>
                  </div>
                  <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
                    <div className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("剩余预算", "Budget left")}
                    </div>
                    <div className="tone-tabular mt-0.5 text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      ¥5,050
                    </div>
                  </div>
                </div>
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
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <img
                    src="/images/principles/kyoto-machiya.webp"
                    alt={t("京都鸭川町屋和室", "Kamogawa Machiya tatami room in Kyoto")}
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="h-[62px] w-[82px] shrink-0 rounded-[var(--tone-radius-md)] object-cover"
                  />
                  <div className="min-w-0">
                    <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {t("鸭川町屋 · 续住一晚", "Kamogawa Machiya · +1 night")}
                    </div>
                    <div className="tone-tabular mt-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("10 月 16 日（周五）· ¥980", "Fri, Oct 16 · ¥980")}
                    </div>
                    <div
                      className={`mt-1 inline-flex items-center gap-1.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium ${
                        machiyaBooked
                          ? "text-[var(--tone-success-ink)]"
                          : "text-[var(--tone-warning-ink)]"
                      }`}
                    >
                      {machiyaBooked ? (
                        <Check
                          size={13}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertTriangle
                          size={13}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        {machiyaBooked
                          ? t("已订妥，入住码已同步到行程", "Booked · check-in code added to trip")
                          : t("仅剩最后一间二楼和室", "Only 1 upstairs tatami room left")}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <ToneButton variant="ghost" size="sm" onClick={() => setPolicyPreview((v) => !v)}>
                    {t("退改说明", "Policy")}
                  </ToneButton>
                  <ToneButton
                    variant={machiyaBooked ? "secondary" : "primary"}
                    size="sm"
                    onClick={() => setMachiyaBooked((v) => !v)}
                  >
                    {machiyaBooked ? t("已预订", "Booked") : t("预订这一晚", "Book this night")}
                  </ToneButton>
                </div>
              </div>

              {policyPreview ? (
                <div className="border-t border-[var(--tone-border-subtle)] pt-2.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t(
                    "入住前 24 小时可免费取消，无需预付押金。",
                    "Free cancellation up to 24 hours before check-in, no deposit required."
                  )}
                </div>
              ) : null}
            </div>
          }
          backContent={
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3.5">
                <img
                  src="/images/principles/kyoto-machiya.webp"
                  alt={t("京都鸭川町屋和室", "Kamogawa Machiya tatami room in Kyoto")}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="h-[62px] w-[82px] shrink-0 rounded-[var(--tone-radius-md)] object-cover"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {t("鸭川町屋 · 续住一晚", "Kamogawa Machiya · +1 night")}
                  </div>
                  <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("10 月 16 日（周五）· ¥980", "Fri, Oct 16 · ¥980")}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <ToneBadge tone="info">{t("热门房源", "Popular")}</ToneBadge>
                    <ToneBadge tone="warning">{t("仅剩 1 间", "1 left")}</ToneBadge>
                    <ToneBadge tone="success">{t("免费取消", "Free cancel")}</ToneBadge>
                    <ToneBadge tone="destructive">{t("限时特惠", "Flash deal")}</ToneBadge>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setBadMachiyaAction("coupon")}
                  className="tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-md)] border border-[var(--tone-warning)] bg-[var(--tone-warning-soft)] px-3 py-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-warning-ink)] shadow-[var(--tone-shadow-xs)]"
                >
                  {badMachiyaAction === "coupon"
                    ? t("已领 ¥100 券", "¥100 claimed")
                    : t("领券立减", "Get coupon")}
                </button>
                <ToneButton
                  variant="destructive"
                  size="sm"
                  onClick={() => setBadMachiyaAction("book")}
                >
                  {badMachiyaAction === "book"
                    ? t("已加入订单", "Added to order")
                    : t("立即预订", "Book now")}
                </ToneButton>
                <button
                  type="button"
                  onClick={() => setBadMachiyaAction("share")}
                  className="tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-md)] border border-[var(--tone-info)] bg-[var(--tone-info-soft)] px-3 py-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-info-ink)] shadow-[var(--tone-shadow-xs)]"
                >
                  {badMachiyaAction === "share"
                    ? t("链接已复制", "Link copied")
                    : t("分享给朋友", "Share")}
                </button>
              </div>
            </div>
          }
        />
      );

    case "intuition-first": {
      const totalSeconds = 252; // 04:12
      const elapsedSeconds = Math.round((guideProgress / 100) * totalSeconds);
      const formatGuideTime = (secs: number) =>
        `${padTwo(Math.floor(secs / 60))}:${padTwo(secs % 60)}`;
      const currentGuideTime = formatGuideTime(elapsedSeconds);
      const totalGuideTime = formatGuideTime(totalSeconds);

      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={frontLabel}
          backLabel={backLabel}
          frontContent={
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("伏见稻荷 · 千本鸟居", "Fushimi Inari · Senbon Torii")}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-0.5">
                  <ToneButton
                    variant="ghost"
                    size="icon-sm"
                    aria-label={
                      guideBookmarked ? t("取消收藏", "Remove bookmark") : t("收藏", "Bookmark")
                    }
                    aria-pressed={guideBookmarked}
                    onClick={() => setGuideBookmarked((v) => !v)}
                  >
                    <Bookmark
                      size={16}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      fill={guideBookmarked ? "currentColor" : "none"}
                      aria-hidden="true"
                    />
                  </ToneButton>
                  <ToneButton
                    variant="ghost"
                    size="icon-sm"
                    aria-label={guideShared ? t("链接已复制", "Link copied") : t("分享", "Share")}
                    onClick={() => setGuideShared((v) => !v)}
                  >
                    {guideShared ? (
                      <Check
                        size={16}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                    ) : (
                      <Share2
                        size={16}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                    )}
                  </ToneButton>
                </div>
              </div>

              <div className="space-y-1.5">
                <ToneSlider
                  min={0}
                  max={100}
                  value={guideProgress}
                  onValueChange={setGuideProgress}
                  formatValue={(v) => formatGuideTime(Math.round((v / 100) * totalSeconds))}
                  aria-label={t("播放进度", "Playback progress")}
                />
                <div className="tone-tabular flex items-center justify-between text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  <span>{currentGuideTime}</span>
                  <span>{totalGuideTime}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <ToneButton
                    variant="ghost"
                    size="icon-sm"
                    aria-label={t("上一段", "Previous segment")}
                    onClick={() => setGuideProgress((p) => Math.max(0, p - 20))}
                  >
                    <SkipBack
                      size={16}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  </ToneButton>
                  <ToneButton
                    variant="primary"
                    size="icon"
                    aria-label={guidePlaying ? t("暂停", "Pause") : t("播放", "Play")}
                    onClick={() => setGuidePlaying((v) => !v)}
                    className="rounded-full"
                  >
                    {guidePlaying ? (
                      <Pause
                        size={16}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                    ) : (
                      <Play
                        size={16}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                    )}
                  </ToneButton>
                  <ToneButton
                    variant="ghost"
                    size="icon-sm"
                    aria-label={t("下一段", "Next segment")}
                    onClick={() => setGuideProgress((p) => Math.min(100, p + 20))}
                  >
                    <SkipForward
                      size={16}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  </ToneButton>
                </div>

                <ToneButton
                  variant="ghost"
                  size="icon-sm"
                  aria-label={guideMuted ? t("取消静音", "Unmute") : t("静音", "Mute")}
                  aria-pressed={guideMuted}
                  onClick={() => setGuideMuted((v) => !v)}
                >
                  {guideMuted ? (
                    <VolumeX
                      size={16}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  ) : (
                    <Volume2
                      size={16}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  )}
                </ToneButton>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-3">
              <div>
                <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("伏见稻荷 · 千本鸟居语音导览", "Fushimi Inari Audio Guide")}
                </div>
                <p className="mt-0.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t(
                    "点击下方按钮控制播放，或拖动进度条跳到想听的位置",
                    "Use the buttons below to control playback or drag the bar to seek"
                  )}
                </p>
              </div>

              <div className="space-y-1">
                <ToneSlider
                  min={0}
                  max={100}
                  value={guideProgress}
                  onValueChange={setGuideProgress}
                  aria-label={t("拖动调整播放进度", "Drag to seek playback")}
                />
                <div className="flex items-center justify-between gap-2 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  <span>{t("拖动滑块以调节当前播放进度", "Drag slider to adjust progress")}</span>
                  <span className="tone-tabular shrink-0">
                    {currentGuideTime} / {totalGuideTime}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <ToneButton
                  variant="secondary"
                  size="xs"
                  onClick={() => setGuideProgress((p) => Math.max(0, p - 20))}
                >
                  <SkipBack
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                  <span>{t("上一段", "Prev")}</span>
                </ToneButton>
                <ToneButton
                  variant="secondary"
                  size="xs"
                  onClick={() => setGuidePlaying((v) => !v)}
                >
                  {guidePlaying ? (
                    <Pause
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  ) : (
                    <Play
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {guidePlaying
                      ? t("点击暂停", "Click to pause")
                      : t("点击播放", "Click to play")}
                  </span>
                </ToneButton>
                <ToneButton
                  variant="secondary"
                  size="xs"
                  onClick={() => setGuideProgress((p) => Math.min(100, p + 20))}
                >
                  <span>{t("下一段", "Next")}</span>
                  <SkipForward
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                </ToneButton>
                <ToneButton variant="secondary" size="xs" onClick={() => setGuideMuted((v) => !v)}>
                  {guideMuted ? (
                    <VolumeX
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  ) : (
                    <Volume2
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {guideMuted ? t("点击开声", "Click to unmute") : t("点击静音", "Click to mute")}
                  </span>
                </ToneButton>
                <ToneButton
                  variant="secondary"
                  size="xs"
                  onClick={() => setGuideBookmarked((v) => !v)}
                >
                  <Bookmark
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    fill={guideBookmarked ? "currentColor" : "none"}
                    aria-hidden="true"
                  />
                  <span>{t("收藏本段", "Save track")}</span>
                </ToneButton>
              </div>
            </div>
          }
        />
      );
    }

    case "recognition-and-clarity": {
      const routeDetails: Record<"train" | "walk" | "taxi", { note: string; cta: string }> = {
        train: {
          note: t("岚电直达岚山站，不用转车，约 ¥250。", "Direct Randen tram to Arashiyama, ¥250."),
          cta: t("选定电车路线", "Use train route"),
        },
        walk: {
          note: t(
            "沿桂川步道慢走，适合天气好时顺路逛。",
            "Scenic walk along the Katsura River path."
          ),
          cta: t("选定步行路线", "Use walking route"),
        },
        taxi: {
          note: t(
            "町屋门口出发直达竹林小径，约 ¥2,400。",
            "Door-to-door to the Bamboo Grove, ~¥2,400."
          ),
          cta: t("选定打车路线", "Use taxi route"),
        },
      };
      const currentRoute = routeDetails[routeMode];

      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={frontLabel}
          backLabel={backLabel}
          align="start"
          frontContent={
            <div className="space-y-3.5">
              <div className="overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]">
                <img
                  src="/images/principles/kyoto-arashiyama.webp"
                  alt={t("去岚山怎么走", "Route to Arashiyama")}
                  width={960}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  className="h-[144px] w-full object-cover object-center sm:h-[160px]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("去岚山怎么走", "Route to Arashiyama")}
                </span>
                <ToneSegmentedControl<"train" | "walk" | "taxi">
                  size="sm"
                  locale={locale}
                  ariaLabel={t("选择去岚山的出行方式", "Choose route to Arashiyama")}
                  value={routeMode}
                  onChange={(val) => {
                    setRouteMode(val);
                    setRouteSaved(false);
                  }}
                  options={[
                    {
                      value: "train",
                      icon: (
                        <TrainFront
                          size={13}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          aria-hidden="true"
                          className="hidden sm:block"
                        />
                      ),
                      label: t("电车 · 28 分", "Train · 28m"),
                    },
                    {
                      value: "walk",
                      icon: (
                        <Footprints
                          size={13}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          aria-hidden="true"
                          className="hidden sm:block"
                        />
                      ),
                      label: t("步行 · 46 分", "Walk · 46m"),
                    },
                    {
                      value: "taxi",
                      icon: (
                        <Car
                          size={13}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          aria-hidden="true"
                          className="hidden sm:block"
                        />
                      ),
                      label: t("打车 · 16 分", "Taxi · 16m"),
                    },
                  ]}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {currentRoute.note}
                </span>
                <ToneButton
                  variant={routeSaved ? "secondary" : "primary"}
                  size="sm"
                  onClick={() => setRouteSaved((v) => !v)}
                >
                  {routeSaved ? (
                    <>
                      <Check
                        size={14}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                      <span>{t("已写入明日行程", "Added to tomorrow")}</span>
                    </>
                  ) : (
                    <span>{currentRoute.cta}</span>
                  )}
                </ToneButton>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-3">
              <div className="overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]">
                <img
                  src="/images/principles/kyoto-arashiyama.webp"
                  alt={t("去岚山怎么走", "Route to Arashiyama")}
                  width={960}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  className="h-[144px] w-full object-cover object-center sm:h-[160px]"
                />
              </div>
              <div>
                <div className="text-[length:calc(12px*var(--tone-font-scale,1))] tracking-[0.06em] text-[var(--tone-ink-muted)]">
                  {t("01 · 路线配置面板", "01 · ROUTE CONFIG")}
                </div>
                <div className="mt-1 text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("出行方式设置", "Travel mode settings")}
                </div>
                <div className="mt-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t(
                    "请在这里配置并管理您的目的地出行方式偏好",
                    "Configure and manage your destination travel mode preferences here"
                  )}
                </div>
              </div>
              <form
                className="space-y-1.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  const code = badModeCode.trim().toUpperCase();
                  if (code === "T1" || code === "W2" || code === "C3") {
                    setBadModeFeedback("ok");
                  } else {
                    setBadModeFeedback("error");
                  }
                }}
              >
                <div className="flex items-center gap-2">
                  <ToneInput
                    size="sm"
                    locale={locale}
                    value={badModeCode}
                    onChange={(e) => {
                      setBadModeCode(e.target.value);
                      if (badModeFeedback !== "idle") setBadModeFeedback("idle");
                    }}
                    placeholder={t(
                      "输入交通代号（T1 / W2 / C3）",
                      "Enter mode code (T1 / W2 / C3)"
                    )}
                    aria-label={t("交通代号", "Mode code")}
                    className="flex-1"
                  />
                  <ToneButton type="submit" variant="secondary" size="sm">
                    {t("提交", "Submit")}
                  </ToneButton>
                </div>
                {badModeFeedback === "error" ? (
                  <div className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-danger-ink)]">
                    {t("无效代号，请输入 T1 / W2 / C3", "Invalid code. Enter T1, W2, or C3.")}
                  </div>
                ) : badModeFeedback === "ok" ? (
                  <div className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]">
                    {t("已保存配置", "Configuration saved")}
                  </div>
                ) : null}
              </form>
            </div>
          }
        />
      );
    }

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
                <span>{t("搜景点", "Search stops")}</span>
                <span aria-hidden="true" className="text-[var(--tone-ink-muted)]">
                  ·
                </span>
                <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                  Esc
                </kbd>
                <span>{t("关弹窗", "Dismiss")}</span>
              </div>

              <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)]">
                <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <span className="inline-flex min-w-0 items-center gap-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                    <MapPin
                      size={14}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="shrink-0 text-[var(--tone-ink-muted)]"
                    />
                    <span className="truncate">
                      {stopRemoved
                        ? t("已将「银阁寺」移出今日，随时可加回", "Removed Ginkaku-ji from today")
                        : stopKept
                          ? t("已保留「银阁寺」，今日照常前往", "Kept Ginkaku-ji on today's plan")
                          : t("银阁寺 · 暂不去", "Ginkaku-ji · skip today")}
                    </span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    {stopRemoved ? (
                      <ToneButton
                        variant="secondary"
                        size="xs"
                        onClick={() => {
                          setStopRemoved(false);
                          setStopKept(false);
                        }}
                      >
                        {t("加回今日", "Restore")}
                      </ToneButton>
                    ) : (
                      <>
                        <ToneButton variant="ghost" size="xs" onClick={() => setStopKept(true)}>
                          {t("取消", "Cancel")}
                        </ToneButton>
                        <ToneButton
                          variant="secondary"
                          size="xs"
                          onClick={() => {
                            setStopKept(false);
                            setStopRemoved(true);
                          }}
                        >
                          {t("移出今日", "Remove")}
                        </ToneButton>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5">
                  <span className="inline-flex min-w-0 items-center gap-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                    <Calendar
                      size={14}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="shrink-0 text-[var(--tone-ink-muted)]"
                    />
                    <span className="truncate">
                      {deleteBlocked
                        ? t("仅作演示，已拦截真实删除", "Demo only · real deletion blocked")
                        : deleteWarning
                          ? t(
                              "不可逆销毁：清空后所有手账无法找回",
                              "Permanent: notes cannot be recovered"
                            )
                          : t("京都五日独行 · 整趟行程", "Kyoto 5-day trip · all data")}
                    </span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <ToneButton
                      variant="ghost"
                      size="xs"
                      onClick={() => {
                        setDeleteWarning(false);
                        setDeleteBlocked(false);
                      }}
                    >
                      {t("取消", "Cancel")}
                    </ToneButton>
                    <ToneButton
                      variant="destructive"
                      size="xs"
                      onClick={() => {
                        if (deleteBlocked) {
                          setDeleteBlocked(false);
                          setDeleteWarning(false);
                        } else if (deleteWarning) {
                          setDeleteBlocked(true);
                        } else {
                          setDeleteWarning(true);
                        }
                      }}
                    >
                      {deleteBlocked
                        ? t("重置", "Reset")
                        : deleteWarning
                          ? t("确认清空", "Confirm delete")
                          : t("彻底删除", "Delete permanently")}
                    </ToneButton>
                  </div>
                </div>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                  Ctrl+Alt+S
                </kbd>
                <span>{t("搜索", "Search")}</span>
                <span aria-hidden="true" className="text-[var(--tone-ink-muted)]">
                  ·
                </span>
                <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                  Ctrl+Q
                </kbd>
                <span>{t("关弹窗", "Dismiss")}</span>
              </div>

              <div className="divide-y divide-[var(--tone-border)] rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3">
                <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <span className="inline-flex min-w-0 items-center gap-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                    <MapPin
                      size={14}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="shrink-0 text-[var(--tone-ink-muted)]"
                    />
                    <span className="truncate">
                      {badStopDeleted
                        ? t("已删除「银阁寺」", "Deleted Ginkaku-ji")
                        : t("银阁寺 · 暂不去", "Ginkaku-ji · skip today")}
                    </span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    {badStopDeleted ? (
                      <ToneButton
                        variant="ghost"
                        size="xs"
                        onClick={() => setBadStopDeleted(false)}
                      >
                        {t("重置", "Reset")}
                      </ToneButton>
                    ) : (
                      <>
                        <ToneButton
                          variant="primary"
                          size="xs"
                          onClick={() => setBadStopDeleted(true)}
                        >
                          {t("确认删除", "Delete")}
                        </ToneButton>
                        <ToneButton variant="ghost" size="xs">
                          {t("取消", "Cancel")}
                        </ToneButton>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <span className="inline-flex min-w-0 items-center gap-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                    <Calendar
                      size={14}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="shrink-0 text-[var(--tone-ink-muted)]"
                    />
                    <span className="truncate">
                      {badTripRemoved
                        ? t("整趟行程已清空", "Entire trip cleared")
                        : t("京都五日独行 · 整趟行程", "Kyoto 5-day trip · all data")}
                    </span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    {badTripRemoved ? (
                      <ToneButton
                        variant="ghost"
                        size="xs"
                        onClick={() => setBadTripRemoved(false)}
                      >
                        {t("重置", "Reset")}
                      </ToneButton>
                    ) : (
                      <>
                        <ToneButton variant="ghost" size="xs">
                          {t("关闭", "Close")}
                        </ToneButton>
                        <ToneButton
                          variant="destructive"
                          size="xs"
                          onClick={() => setBadTripRemoved(true)}
                        >
                          {t("移除", "Remove")}
                        </ToneButton>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          }
        />
      );

    case "responsive-feedback": {
      const formatted = formatReadingClock(clockTicks);
      const clockToggle = (
        <button
          type="button"
          onClick={() => setClockRunning((v) => !v)}
          aria-label={
            clockRunning ? t("暂停倒计时", "Pause countdown") : t("继续倒计时", "Resume countdown")
          }
          className="tone-touch-target tone-focus inline-flex size-7 cursor-pointer items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
        >
          {clockRunning && !instantLike ? (
            <Pause
              size={12}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
            />
          ) : (
            <Play size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth aria-hidden="true" />
          )}
        </button>
      );

      return (
        <div ref={clockSectionRef}>
          <TactileFlipCard
            locale={locale}
            frontLabel={t("160ms · 等宽", "160ms · Tabular")}
            backLabel={t("650ms · 比例", "650ms · Proportional")}
            align="start"
            frontContent={
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src="/images/principles/kyoto-randen.webp"
                        alt={t("岚电换乘指引", "Randen tram platform")}
                        width={640}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        className="h-[46px] w-[62px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
                      />
                      <span className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        {t("岚电换乘指引", "Randen tram platform")}
                      </span>
                    </div>
                    <ToneButton
                      variant="secondary"
                      size="xs"
                      onClick={() => setFastOpen((v) => !v)}
                    >
                      {fastOpen ? t("收起站台", "Hide platform") : t("展开站台", "Show platform")}
                    </ToneButton>
                  </div>
                  <div
                    style={{
                      gridTemplateRows: fastOpen ? "1fr" : "0fr",
                      transitionProperty: "grid-template-rows, opacity",
                      transitionDuration: instantLike ? "0ms" : fastOpen ? "160ms" : "110ms",
                      transitionTimingFunction: fastOpen
                        ? "var(--tone-ease-out)"
                        : "var(--tone-ease-exit)",
                      opacity: fastOpen ? 1 : 0,
                    }}
                    className="grid overflow-hidden"
                  >
                    <div className="min-h-0">
                      <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                        {t(
                          "四条大宫站 · 3 号站台（往岚山方向），上车直接刷 ICOCA。",
                          "Shijo-Omiya · Platform 3 (for Arashiyama). Tap ICOCA on boarding."
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3">
                  <div className="flex items-center gap-2">
                    {clockToggle}
                    <div>
                      <div className="text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        {t("距离发车 · 往岚山", "Departs for Arashiyama")}
                      </div>
                      <div className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t("等宽数字，稳如站牌", "Tabular numerals stay steady")}
                      </div>
                    </div>
                  </div>
                  <span className="tone-tabular text-[length:calc(24px*var(--tone-font-scale,1))] leading-none font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    {formatted}
                  </span>
                </div>
              </div>
            }
            backContent={
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src="/images/principles/kyoto-randen.webp"
                        alt={t("岚电换乘指引", "Randen tram platform")}
                        width={640}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        className="h-[46px] w-[62px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
                      />
                      <span className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        {t("岚电换乘指引", "Randen tram platform")}
                      </span>
                    </div>
                    <ToneButton
                      variant="secondary"
                      size="xs"
                      onClick={() => setSlowOpen((v) => !v)}
                    >
                      {slowOpen ? t("收起站台", "Hide platform") : t("展开站台", "Show platform")}
                    </ToneButton>
                  </div>
                  <div
                    style={{
                      gridTemplateRows: slowOpen ? "1fr" : "0fr",
                      transitionProperty: "grid-template-rows, opacity",
                      transitionDuration: instantLike ? "0ms" : "650ms",
                      transitionTimingFunction: "ease-in-out",
                      opacity: slowOpen ? 1 : 0,
                    }}
                    className="grid overflow-hidden"
                  >
                    <div className="min-h-0">
                      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                        {t(
                          "四条大宫站 · 3 号站台（往岚山方向），上车直接刷 ICOCA。",
                          "Shijo-Omiya · Platform 3 (for Arashiyama). Tap ICOCA on boarding."
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border)] pt-3">
                  <div className="flex items-center gap-2">
                    {clockToggle}
                    <div>
                      <div className="text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        {t("距离发车 · 往岚山", "Departs for Arashiyama")}
                      </div>
                      <div className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t("往岚山方向电车", "Randen tram to Arashiyama")}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{ fontVariantNumeric: "proportional-nums" }}
                    className="font-sans text-[length:calc(24px*var(--tone-font-scale,1))] leading-none font-semibold text-[var(--tone-ink)]"
                  >
                    {formatted}
                  </span>
                </div>
              </div>
            }
          />
        </div>
      );
    }

    case "forgiving-recovery":
      return (
        <TactileFlipCard
          locale={locale}
          frontLabel={frontLabel}
          backLabel={backLabel}
          frontContent={
            skippedStop ? (
              <div className="flex min-h-[64px] flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src="/images/principles/kyoto-philosopher-path.webp"
                    alt=""
                    aria-hidden="true"
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="h-[44px] w-[58px] shrink-0 rounded-[var(--tone-radius-sm)] object-cover opacity-50 grayscale"
                  />
                  <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                    {t("已划掉「哲学之道」", "Crossed off Philosopher's Path")}
                  </span>
                </div>
                <ToneButton variant="secondary" size="xs" onClick={() => setSkippedStop(false)}>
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
              <div className="flex min-h-[72px] flex-wrap items-center justify-between gap-3 py-1 sm:flex-nowrap sm:gap-4">
                <div className="flex min-w-0 flex-1 items-center gap-3.5">
                  <img
                    src="/images/principles/kyoto-philosopher-path.webp"
                    alt={t("15:00 · 哲学之道", "15:00 · Philosopher's Path")}
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="h-[54px] w-[72px] shrink-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] object-cover sm:h-[68px] sm:w-[90px]"
                  />
                  <div className="min-w-0">
                    <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {t("15:00 · 哲学之道", "15:00 · Philosopher's Path")}
                    </div>
                    <div className="mt-1 flex items-start gap-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.45] text-[var(--tone-ink-muted)]">
                      <CloudRain
                        size={13}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className="mt-0.5 shrink-0"
                      />
                      <span>
                        {t("午后飘起小雨，想先跳过这一站", "Light rain outside · skip for now")}
                      </span>
                    </div>
                  </div>
                </div>
                <ToneButton
                  variant="primary"
                  size="xs"
                  className="shrink-0"
                  onClick={() => setSkippedStop(true)}
                >
                  <X
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                  <span>{t("划掉", "Skip")}</span>
                </ToneButton>
              </div>
            )
          }
          backContent={
            <div className="relative min-h-[112px]">
              {nagRemoved ? (
                <div className="flex min-h-[72px] flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5">
                  <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("已从今日行程移除「哲学之道」", "Removed Philosopher's Path from today")}
                  </span>
                  <ToneButton
                    variant="secondary"
                    size="xs"
                    onClick={() => {
                      setNagRemoved(false);
                      setNagConfirmOpen(false);
                    }}
                  >
                    {t("恢复", "Restore")}
                  </ToneButton>
                </div>
              ) : (
                <div className="flex min-h-[72px] flex-wrap items-center justify-between gap-3 py-1 sm:flex-nowrap sm:gap-4">
                  <div className="flex min-w-0 flex-1 items-center gap-3.5">
                    <img
                      src="/images/principles/kyoto-philosopher-path.webp"
                      alt={t("15:00 · 哲学之道", "15:00 · Philosopher's Path")}
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="h-[54px] w-[72px] shrink-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] object-cover sm:h-[68px] sm:w-[90px]"
                    />
                    <div className="min-w-0">
                      <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        {t("15:00 · 哲学之道", "15:00 · Philosopher's Path")}
                      </div>
                      <div className="mt-1 flex items-start gap-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.45] text-[var(--tone-ink-muted)]">
                        <CloudRain
                          size={13}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          aria-hidden="true"
                          className="mt-0.5 shrink-0"
                        />
                        <span>
                          {t("午后飘起小雨，想先跳过这一站", "Light rain outside · skip for now")}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ToneButton
                    variant="secondary"
                    size="xs"
                    className="shrink-0"
                    onClick={() => setNagConfirmOpen(true)}
                  >
                    {t("划掉", "Skip")}
                  </ToneButton>
                </div>
              )}

              {nagConfirmOpen && !nagRemoved ? (
                <div className="absolute inset-0 z-10 flex items-center justify-center rounded-[var(--tone-radius-md)] bg-[var(--tone-scrim)] p-2">
                  <div className="w-full max-w-[360px] space-y-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-lg)]">
                    <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {t("确认操作", "Confirm action")}
                    </div>
                    <div className="text-[length:calc(12.5px*var(--tone-font-scale,1))] leading-[1.5] text-[var(--tone-ink-secondary)]">
                      {t(
                        "您确定要从今日行程中移除「哲学之道」吗？此操作无法撤销。",
                        "Are you sure you want to remove Philosopher's Path? This action cannot be undone."
                      )}
                    </div>
                    <div className="flex justify-end gap-2">
                      <ToneButton
                        variant="ghost"
                        size="xs"
                        onClick={() => setNagConfirmOpen(false)}
                      >
                        {t("取消", "Cancel")}
                      </ToneButton>
                      <ToneButton
                        variant="primary"
                        size="xs"
                        onClick={() => {
                          setNagRemoved(true);
                          setNagConfirmOpen(false);
                        }}
                      >
                        {t("确定移除", "OK")}
                      </ToneButton>
                    </div>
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
                  placeholder={t(
                    "在鸭川边记一句随笔，回车保存…",
                    "Jot a note by Kamogawa, press Enter…"
                  )}
                  aria-label={t("旅行随笔输入框", "Travel journal input")}
                  className="min-h-[44px] flex-1"
                />
                <ToneButton
                  type="submit"
                  variant="primary"
                  size="md"
                  className="min-h-[44px] shrink-0"
                >
                  {t("记下", "Save")}
                </ToneButton>
              </form>
              <div className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {imeGuardNote ? (
                  <div className="text-[var(--tone-accent-ink)]">
                    {t(
                      "检测到中文输入法正在选词，等你选完字再保存。",
                      "IME composition detected; waiting until you confirm the phrase."
                    )}
                  </div>
                ) : null}
                <div className="flex items-center gap-3">
                  <img
                    src="/images/principles/kyoto-kamogawa.webp"
                    alt={t("鸭川晚步", "Kamogawa River walk")}
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="h-[42px] w-[56px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
                  />
                  <div className="min-w-0">
                    <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.55] text-[var(--tone-ink-secondary)]">
                      {savedNotes[0]}
                    </div>
                    <div className="mt-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("鸭川随笔：", "Journal: ").replace(/[:：]\s*$/, "")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
          backContent={
            <div className="space-y-3">
              <form
                className="flex items-center gap-1.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  const trimmed = badNoteInput.trim();
                  if (!trimmed) return;
                  setBadSavedNotes((prev) => [trimmed, ...prev].slice(0, 2));
                  setBadNoteInput("");
                }}
              >
                <input
                  type="text"
                  value={badNoteInput}
                  onChange={(e) => setBadNoteInput(e.target.value)}
                  placeholder={t("写点什么…", "Write note…")}
                  className="h-[24px] min-w-0 flex-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2 text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-muted)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--tone-border)] sm:text-[length:calc(12px*var(--tone-font-scale,1))]"
                />
                <button
                  type="submit"
                  className="inline-flex h-[24px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--tone-border)]"
                >
                  {t("发", "Go")}
                </button>
              </form>
              <div className="flex items-center gap-3 border-t border-[var(--tone-border)] pt-3">
                <img
                  src="/images/principles/kyoto-kamogawa.webp"
                  alt={t("鸭川晚步", "Kamogawa River walk")}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="h-[42px] w-[56px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                      {badSavedNotes[0]}
                    </span>
                    <span className="shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("刚刚发出", "Just sent")}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("鸭川随笔：", "Journal: ").replace(/[:：]\s*$/, "")}
                  </div>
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
  isFirst = false,
  isHome = false,
}: {
  principle: TonePrinciple;
  locale: Locale;
  isFirst?: boolean;
  isHome?: boolean;
}) {
  const t = useLocaleCopy("system-brand", locale);
  const tMeta = useLocaleCopy("system-meta", locale);
  const copy = PRINCIPLE_ESSAY_COPY[principle.id];
  const deepDiveTopic = copy.deepDiveSlug ? getSystemTopic(copy.deepDiveSlug) : undefined;
  const title = t(principle.zhName, principle.enName);

  return (
    <article
      id={principle.id}
      data-system-toc={title}
      className={
        isFirst
          ? "scroll-mt-24"
          : isHome
            ? "scroll-mt-24 border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-14"
            : "scroll-mt-24 border-t border-[var(--tone-border-subtle)] pt-10 sm:pt-12"
      }
    >
      <header className={isHome ? "space-y-2.5" : "max-w-[66ch] space-y-2.5"}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="tone-display-heading inline-flex items-baseline gap-2.5 text-[length:calc(22px*var(--tone-font-scale,1))] leading-[1.24] text-[var(--tone-ink)] sm:text-[length:calc(25px*var(--tone-font-scale,1))]">
            <span
              aria-hidden="true"
              className="tone-tabular font-sans text-[length:calc(14px*var(--tone-font-scale,1))] font-normal tracking-normal text-[var(--tone-ink-muted)] sm:text-[length:calc(15px*var(--tone-font-scale,1))]"
            >
              {padTwo(principle.index + 1)}
            </span>
            <span>{title}</span>
          </h3>

          {!isHome && deepDiveTopic ? (
            <Link
              to={getLocalizedSystemTopicRoute(locale)}
              params={{ topic: deepDiveTopic.slug }}
              className="tone-touch-target tone-focus inline-flex items-center gap-0.5 rounded-[var(--tone-radius-sm)] py-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>{tMeta(deepDiveTopic.titleZh, deepDiveTopic.titleEn)}</span>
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

      <figure className="mt-5">
        <FlipCardTitleContext.Provider value={title}>
          <PrincipleFigure principleId={principle.id} locale={locale} />
        </FlipCardTitleContext.Provider>

        <figcaption
          className={
            isHome
              ? "mt-3.5 text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.78] [text-wrap:pretty] text-[var(--tone-ink-secondary)]"
              : "mt-3.5 max-w-[66ch] text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.78] [text-wrap:pretty] text-[var(--tone-ink-secondary)]"
          }
        >
          {t(copy.zhBody, copy.enBody)}
        </figcaption>
      </figure>
    </article>
  );
}

/* ==========================================================================
 * Main Principles Topic
 * ========================================================================== */

export function PrinciplesTopic({
  locale,
  showSpecFooter = true,
  variant = "doc",
}: {
  locale: Locale;
  showSpecFooter?: boolean;
  variant?: "doc" | "home";
}) {
  const t = useLocaleCopy("system-brand", locale);
  const [extraDocs, setExtraDocs] = React.useState(0);
  const isHome = variant === "home";

  const part1 = TONE_P0_PRINCIPLES.slice(0, 3);
  const part2 = TONE_P0_PRINCIPLES.slice(3, 7);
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
      note: t(
        "纯墨默认强调色（可切换 {count} 组预设）",
        "Pure ink default accent ({count} preset families)",
        { count: TONE_PALETTE_FAMILIES.length }
      ),
      swatch: "var(--tone-accent)",
    },
    {
      token: "TONE_PRINCIPLES",
      value: `${TONE_P0_PRINCIPLES.length} P0 + ${TONE_P1_PRINCIPLES.length} P1`,
      note: t("@tonenote/core 11 条设计原则定义", "11 principles in @tonenote/core"),
    },
    {
      token: "TONE_BRAND_HOUSE",
      value: TONE_BRAND_HOUSE.systemName,
      note: t("品牌名称常量", "Brand name constant"),
    },
  ];

  if (isHome) {
    const allPrinciples = [...part1, ...part2, ...part3];
    return (
      <FlipButtonModeContext.Provider value="peel">
        <div className="min-w-0 space-y-12 sm:space-y-14">
          <header
            id="principles-intro"
            className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-10 sm:pt-12"
          >
            <h2 className="tone-display-heading text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.28] text-[var(--tone-ink)] sm:text-[length:calc(22px*var(--tone-font-scale,1))]">
              {t("十一条设计原则", "Eleven design principles")}
            </h2>
            <p className="text-[length:calc(15px*var(--tone-font-scale,1))] leading-[1.82] [text-wrap:pretty] text-[var(--tone-ink-secondary)]">
              {t(
                "我们把反复打磨中攒下的经验，整理成了这十一条设计原则，希望能帮大家更容易做出好用的产品。",
                "We distilled our experience from repeated refinement into eleven design principles—hoping they help make better products a little easier to build."
              )}
            </p>
          </header>

          {allPrinciples.map((principle) => (
            <PrincipleEssayChapter
              key={principle.id}
              principle={principle}
              locale={locale}
              isFirst={false}
              isHome
            />
          ))}
        </div>
      </FlipButtonModeContext.Provider>
    );
  }

  return (
    <div className="min-w-0 space-y-12 sm:space-y-14">
      {/* Part I — Structure */}
      <section
        id="supreme-principles"
        data-system-toc={t("结构取舍", "Structure")}
        className="scroll-mt-24 space-y-10 sm:space-y-12"
      >
        <div className="max-w-[66ch] space-y-1.5 border-s-2 border-[var(--tone-accent)] ps-4">
          <h2 className="tone-display-heading text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.25] text-[var(--tone-ink)] sm:text-[length:calc(22px*var(--tone-font-scale,1))]">
            {t("结构取舍", "Structure")}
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

      {/* Part II — Visual Order */}
      <section
        id="visual-order"
        data-system-toc={t("视觉与直觉", "Visual Order")}
        className="scroll-mt-24 space-y-10 pt-2 sm:space-y-12"
      >
        <div className="max-w-[66ch] space-y-1.5 border-s-2 border-[var(--tone-accent)] ps-4">
          <h2 className="tone-display-heading text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.25] text-[var(--tone-ink)] sm:text-[length:calc(22px*var(--tone-font-scale,1))]">
            {t("视觉与直觉", "Visual Order")}
          </h2>
          <p className="text-[length:calc(14.5px*var(--tone-font-scale,1))] leading-[1.75] text-[var(--tone-ink-secondary)]">
            {t(
              "前七条优先级最高。装饰和清晰冲突时，先按这七条定。",
              "These first seven rules take top priority whenever ornament conflicts with clarity."
            )}
          </p>
        </div>

        <div className="space-y-12 sm:space-y-14">
          {part2.map((principle) => (
            <PrincipleEssayChapter key={principle.id} principle={principle} locale={locale} />
          ))}
        </div>
      </section>

      {/* Part III — Interaction & Accessibility */}
      <section
        id="craft-rules"
        data-system-toc={t("交互与易用", "Interaction")}
        className="scroll-mt-24 space-y-10 pt-2 sm:space-y-12"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-s-2 border-[var(--tone-border-strong)] ps-4">
          <h2 className="tone-display-heading text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.25] text-[var(--tone-ink)] sm:text-[length:calc(22px*var(--tone-font-scale,1))]">
            {t("交互与易用", "Interaction & Access")}
          </h2>

          <div className="flex flex-wrap items-center gap-4 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium">
            <a
              href="#craft-benchmarks"
              className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>{t("品质基准", "Craft Standards")}</span>
              <ArrowUpRight
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
            </a>
            <Link
              to={getLocalizedAiRoute(locale)}
              className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>
                {t("{count} 项自动检查", "{count} Auto Checks", {
                  count: TONE_TOTAL_AUDIT_RULE_COUNT,
                })}
              </span>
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

      <RedlinesSection locale={locale} embedded />

      {showSpecFooter ? (
        <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
      ) : null}
    </div>
  );
}
