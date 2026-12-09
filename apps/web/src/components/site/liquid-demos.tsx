import {
  ToneAccordion,
  ToneActionButton,
  ToneButton,
  ToneButtonGroup,
  ToneCard,
  ToneCheckbox,
  ToneDialog,
  ToneDialogAction,
  ToneDropdownMenu,
  ToneInput,
  TonePopover,
  ToneSegmentedControl,
  ToneSelect,
  ToneSlider,
  ToneSlideToConfirm,
  ToneSwitch,
  ToneToaster,
  toneToast,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import {
  AlarmClock,
  Bell,
  CloudSun,
  Moon,
  MoreHorizontal,
  Navigation,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sun,
} from "lucide-react";
import * as React from "react";

/* ==========================================================================
 * Flat-DOM Optical Backdrops (Verbatim upstream dom-snapshot discipline)
 *
 * dom-snapshot.ts snapshots plain DOM boxes, hairlines, and text; gradients
 * and CSS masks on backdrop lines are invisible to the snapshot. Each grid
 * cell draws its own 1px top & left hairline with radial per-cell opacity.
 * ========================================================================== */

const GRID_COLS = 13;
const GRID_ROWS = 7;

function cellFade(col: number, row: number): number {
  const distance = Math.hypot(
    (col - (GRID_COLS - 1) / 2) / (GRID_COLS / 2),
    (row - (GRID_ROWS - 1) / 2) / (GRID_ROWS / 2)
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
}

export function CenteredHairlineGrid({ offsetY = 0 }: { offsetY?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]"
      style={{ top: offsetY ? `calc(50% + ${offsetY}px)` : "50%" }}
    >
      {Array.from({ length: GRID_COLS * GRID_ROWS }, (_, i) => (
        <span
          key={i}
          className="relative size-10"
          style={{ opacity: cellFade(i % GRID_COLS, Math.floor(i / GRID_COLS)) }}
        >
          <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
          <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
        </span>
      ))}
    </div>
  );
}

/* ==========================================================================
 * 1. Press — Clear Glass Button over Centered 40px Hairline Grid
 * ========================================================================== */

function ButtonDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [playing, setPlaying] = React.useState(false);

  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <CenteredHairlineGrid />
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ToneButton
          variant="primary"
          size="lg"
          swapKey={playing ? "pause" : "play"}
          onClick={() => setPlaying((v) => !v)}
          className="h-12 gap-2 px-6 text-[15px] font-semibold"
        >
          {playing ? (
            <Pause className="size-4" strokeWidth={1.9} />
          ) : (
            <Play className="size-4" strokeWidth={1.9} />
          )}
          <span>{playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}</span>
        </ToneButton>
        <ToneButton
          variant="accent"
          size="lg"
          onClick={() => setPlaying((v) => !v)}
          className="h-12 px-6 text-[15px] font-semibold"
        >
          {isZh ? "立即发布" : "Publish"}
        </ToneButton>
        <ToneButton
          variant="glass"
          size="lg"
          onClick={() => setPlaying((v) => !v)}
          className="h-12 px-5 text-[15px] font-medium"
        >
          {isZh ? "浮层按钮" : "Overlay"}
        </ToneButton>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 2. Merge — Async Action Button with Pending → Success Label Morph
 * ========================================================================== */

function ActionButtonDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [state, setState] = React.useState<"idle" | "pending" | "success">("idle");
  const timersRef = React.useRef<number[]>([]);

  React.useEffect(
    () => () => {
      for (const id of timersRef.current) window.clearTimeout(id);
    },
    []
  );

  const run = () => {
    if (state === "pending") return;
    setState("pending");
    timersRef.current.push(
      window.setTimeout(() => setState("success"), 1200),
      window.setTimeout(() => setState("idle"), 2800)
    );
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <ToneActionButton
        variant="primary"
        state={state}
        style={{ backgroundColor: "#0a6cff", color: "#ffffff" }}
        className="h-12 gap-2 px-6 text-[15px] font-semibold"
        pendingLabel={isZh ? "正在部署" : "Deploying"}
        successLabel={isZh ? "已部署" : "Deployed"}
        onClick={run}
      >
        {isZh ? "部署到生产环境" : "Deploy to production"}
      </ToneActionButton>
      <button
        type="button"
        onClick={() => setState("idle")}
        className="flex cursor-pointer items-center gap-1.5 text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
      >
        <RotateCcw className="size-3.5" strokeWidth={1.75} />
        <span>{isZh ? "重新演示" : "Start over"}</span>
      </button>
    </div>
  );
}

/* ==========================================================================
 * 3. Travel — Segmented Glass Lens with Large Tabular Metric
 * ========================================================================== */

const DISTANCE_BY_RANGE = {
  day: "8.4",
  week: "52.1",
  month: "214",
  year: "2,480",
} as const;

function TabsDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [range, setRange] = React.useState<keyof typeof DISTANCE_BY_RANGE>("week");

  const subtitle: Record<keyof typeof DISTANCE_BY_RANGE, string> = isZh
    ? { day: "今日里程", week: "本周里程", month: "本月里程", year: "今年里程" }
    : {
        day: "Distance today",
        week: "Distance this week",
        month: "Distance this month",
        year: "Distance this year",
      };

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <p className="text-6xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
          {DISTANCE_BY_RANGE[range]}
          <span className="ml-1.5 text-2xl font-medium text-neutral-500">km</span>
        </p>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{subtitle[range]}</p>
      </div>
      <ToneSegmentedControl
        ariaLabel={isZh ? "周期切换" : "Range"}
        size="md"
        value={range}
        onChange={setRange}
        options={[
          { value: "day", label: isZh ? "日" : "Day" },
          { value: "week", label: isZh ? "周" : "Week" },
          { value: "month", label: isZh ? "月" : "Month" },
          { value: "year", label: isZh ? "年" : "Year" },
        ]}
      />
    </div>
  );
}

/* ==========================================================================
 * 4. Drag — Slide to Confirm with Real Colour-Mirror Orange Neighbour
 * ========================================================================== */

function formatClock(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
}

function SlideToConfirmDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [time, setTime] = React.useState("07:30");

  React.useEffect(() => {
    setTime(formatClock());
    const id = window.setInterval(() => setTime(formatClock()), 10_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="@container w-full max-w-2xl">
      <div className="flex flex-col items-center gap-8 @lg:flex-row @lg:justify-between">
        <div className="flex flex-col items-center @lg:items-start">
          <p className="flex items-center gap-2 text-base text-neutral-600 dark:text-neutral-400">
            <AlarmClock className="size-4.5" strokeWidth={1.75} />
            <span>
              {isZh ? (
                <>
                  <span className="font-light">闹钟</span>{" "}
                  <span className="font-semibold text-neutral-900 dark:text-white">起床时间</span>
                </>
              ) : (
                <>
                  <span className="font-light">Time to</span>{" "}
                  <span className="site-display text-neutral-900 dark:text-white">wake up</span>
                </>
              )}
            </span>
          </p>
          <p className="mt-1 text-6xl font-semibold tracking-tight text-neutral-900 tabular-nums sm:text-7xl dark:text-white">
            {time}
          </p>
        </div>

        <div className="flex w-full max-w-72 flex-col gap-3">
          <button
            type="button"
            className="h-20 w-full cursor-pointer rounded-full bg-orange-500 text-lg font-semibold text-white transition-transform duration-150 motion-safe:active:scale-[0.97]"
          >
            {isZh ? "稍后提醒" : "Snooze"}
          </button>
          <ToneSlideToConfirm
            size="lg"
            fill={false}
            successLabel={isZh ? "已关闭" : "Stopped"}
            onConfirm={() => {}}
          >
            {isZh ? "滑动关闭闹钟" : "Slide to stop"}
          </ToneSlideToConfirm>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 5. Hold — Frosted Radial Glass Cards over Two Sliding Solid-Colour Rows
 * ========================================================================== */

const PILL_COLOURS = ["#0a84ff", "#ff6b3d", "#30d158", "#ff375f", "#ffd60a", "#bf5af2"] as const;

const EDGE_FADE_SVG = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 1" preserveAspectRatio="none"><linearGradient id="f"><stop offset="0" stop-opacity="0"/><stop offset=".1"/><stop offset=".9"/><stop offset="1" stop-opacity="0"/></linearGradient><rect width="100" height="1" fill="url(#f)"/></svg>'
)}")`;

const EDGE_FADE_STYLE: React.CSSProperties = {
  maskImage: EDGE_FADE_SVG,
  WebkitMaskImage: EDGE_FADE_SVG,
  maskSize: "100% 100%",
  WebkitMaskSize: "100% 100%",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
};

function ColorPillRow({
  shift,
  seconds,
  reverse = false,
}: {
  shift: number;
  seconds: number;
  reverse?: boolean;
}) {
  const pills = [...PILL_COLOURS, ...PILL_COLOURS].map(
    (_, i) => PILL_COLOURS[(i + shift) % PILL_COLOURS.length]!
  );
  return (
    <div
      data-glass-marquee=""
      className="flex w-max"
      style={
        {
          "--glass-marquee-duration": `${seconds}s`,
          animationDirection: reverse ? "reverse" : undefined,
        } as React.CSSProperties
      }
    >
      {[0, 1].map((half) => (
        <div key={half} className="flex gap-3 pr-3">
          {pills.map((colour, idx) => (
            <span
              key={idx}
              className="h-12 w-24 shrink-0 rounded-full"
              style={{ backgroundColor: colour }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function CardDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [today, setToday] = React.useState<{ weekday: string; day: number }>({
    weekday: isZh ? "星期一" : "Monday",
    day: 7,
  });

  React.useEffect(() => {
    const now = new Date();
    setToday({
      weekday: now.toLocaleDateString(isZh ? "zh-CN" : "en-US", { weekday: "long" }),
      day: now.getDate(),
    });
  }, [isZh]);

  return (
    <div
      data-bleed=""
      className="@container relative flex w-full items-center justify-center gap-5 py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden"
        style={EDGE_FADE_STYLE}
      >
        <ColorPillRow shift={0} seconds={40} />
        <ColorPillRow shift={3} seconds={48} reverse />
      </div>

      <ToneCard
        variant="glass"
        live
        className="flex size-44 flex-col justify-between p-4 text-left"
      >
        <div>
          <p className="flex items-center gap-1 text-[13px] font-semibold">
            <span>{isZh ? "上海" : "Tokyo"}</span>
            <Navigation className="size-2.5 fill-current" />
          </p>
          <p className="mt-0.5 text-[44px] leading-none font-light tracking-[-0.04em] tabular-nums">
            22°
          </p>
        </div>
        <div className="text-[12px] leading-snug font-semibold">
          <CloudSun className="mb-1 size-4" strokeWidth={1.75} />
          <p>{isZh ? "晴朗" : "Clear"}</p>
          <p className="opacity-60">H:24° L:16°</p>
        </div>
      </ToneCard>

      <ToneCard
        variant="glass"
        live
        className="hidden h-44 w-64 flex-col justify-between p-5 text-left @min-[452px]:flex"
      >
        <div className="flex items-baseline justify-between">
          <p className="text-[14px] font-semibold">{today.weekday}</p>
          <p className="text-[34px] leading-none font-semibold tracking-[-0.05em] tabular-nums">
            {today.day}
          </p>
        </div>
        <ul className="flex flex-col gap-2">
          <li className="flex items-stretch gap-2.5">
            <span className="w-1 shrink-0 rounded-full bg-[#0a84ff]" />
            <span className="min-w-0">
              <span className="block truncate text-[13px] leading-tight font-semibold">
                {isZh ? "设计评审" : "Design Review"}
              </span>
              <span className="block truncate text-[11px] font-medium opacity-60">10:00</span>
            </span>
          </li>
          <li className="flex items-stretch gap-2.5">
            <span className="w-1 shrink-0 rounded-full bg-[#ff6b3d]" />
            <span className="min-w-0">
              <span className="block truncate text-[13px] leading-tight font-semibold">
                {isZh ? "版本发布" : "Release Sync"}
              </span>
              <span className="block truncate text-[11px] font-medium opacity-60">14:30</span>
            </span>
          </li>
        </ul>
      </ToneCard>
    </div>
  );
}

/* ==========================================================================
 * 6. Slide — Brightness Range Slider with Magnifying Lens Thumb
 * ========================================================================== */

function SliderDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [value, setValue] = React.useState(48);

  return (
    <div className="w-full max-w-[300px] space-y-3">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium text-neutral-900 dark:text-white">
          {isZh ? "亮度" : "Brightness"}
        </span>
        <span className="font-mono text-xs text-neutral-500 tabular-nums dark:text-neutral-400">
          {value}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <Moon
          className="size-4 shrink-0 text-neutral-500 dark:text-neutral-400"
          strokeWidth={1.75}
        />
        <div className="min-w-0 flex-1">
          <ToneSlider
            value={value}
            onValueChange={setValue}
            min={0}
            max={100}
            showValue={false}
            showDragTooltip={false}
            aria-label={isZh ? "亮度" : "Brightness"}
          />
        </div>
        <Sun
          className="size-4 shrink-0 text-neutral-500 dark:text-neutral-400"
          strokeWidth={1.75}
        />
      </div>
    </div>
  );
}

/* ==========================================================================
 * 7. Flip — Switch Whose Knob Swells 1.55x Into Clear Glass
 * ========================================================================== */

function SwitchDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [on, setOn] = React.useState(true);

  return (
    <div className="flex items-center gap-4">
      <ToneSwitch
        checked={on}
        onCheckedChange={setOn}
        label={isZh ? "系统通知" : "Notifications"}
      />
    </div>
  );
}

/* ==========================================================================
 * 8. Tick — Checkbox Under a Domed Clear Glass Cap
 * ========================================================================== */

function CheckboxDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [checked, setChecked] = React.useState(true);

  return (
    <ToneCheckbox
      checked={checked}
      onCheckedChange={setChecked}
      size="lg"
      label={isZh ? "记住登录状态" : "Stay signed in"}
    />
  );
}

/* ==========================================================================
 * 9. Stretch — Glass Select over Centered Hairline Grid
 * ========================================================================== */

function SelectDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [value, setValue] = React.useState("express");

  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <CenteredHairlineGrid offsetY={12} />
      <div className="flex w-64 flex-col gap-2">
        <span className="text-sm font-medium text-neutral-900 dark:text-white">
          {isZh ? "配送方式" : "Delivery"}
        </span>
        <ToneSelect
          value={value}
          onValueChange={setValue}
          size="lg"
          placeholder={isZh ? "选择配送速度" : "Choose a speed"}
          options={
            isZh
              ? [
                  { value: "standard", label: "标准达" },
                  { value: "express", label: "极速达" },
                  { value: "same-day", label: "当日达" },
                  { value: "pickup", label: "门店自提（今日休息）", disabled: true },
                ]
              : [
                  { value: "standard", label: "Standard" },
                  { value: "express", label: "Express" },
                  { value: "same-day", label: "Same day" },
                  { value: "pickup", label: "Pickup (closed today)", disabled: true },
                ]
          }
        />
      </div>
    </div>
  );
}

/* ==========================================================================
 * 10. Share — Shared-Body Glass Button Group over Hairline Grid
 * ========================================================================== */

function ButtonGroupDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [archived, setArchived] = React.useState(false);

  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <CenteredHairlineGrid />
      <ToneButtonGroup attached>
        <ToneButton variant="secondary" onClick={() => setArchived((v) => !v)}>
          {archived ? (isZh ? "已归档" : "Archived") : isZh ? "归档" : "Archive"}
        </ToneButton>
        <ToneButton variant="secondary">{isZh ? "举报" : "Report"}</ToneButton>
        <ToneButton variant="secondary" size="icon" aria-label={isZh ? "更多" : "More"}>
          <MoreHorizontal className="size-4" strokeWidth={1.75} />
        </ToneButton>
      </ToneButtonGroup>
    </div>
  );
}

/* ==========================================================================
 * 11. Rise — 38px Sculptural Apple HIG Dialog over Hairline Grid
 * ========================================================================== */

function DialogDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState(isZh ? "春季发布" : "Spring launch");
  const [draft, setDraft] = React.useState(name);

  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <CenteredHairlineGrid />
      <ToneButton
        variant="glass"
        size="lg"
        className="h-12 gap-2 px-6 text-[15px] font-semibold"
        onClick={() => {
          setDraft(name);
          setOpen(true);
        }}
      >
        <Pencil className="size-4" strokeWidth={1.75} />
        <span>{name}</span>
      </ToneButton>

      <ToneDialog
        open={open}
        onClose={() => setOpen(false)}
        title={isZh ? "重命名看板" : "Rename Board"}
        description={
          isZh
            ? "团队里的每个人都会看到新的看板名称。"
            : "Everyone on the team will see the new name."
        }
        footer={
          <div className="grid w-full grid-cols-2 gap-2.5">
            <ToneDialogAction tone="default" className="w-full" onClick={() => setOpen(false)}>
              {isZh ? "取消" : "Cancel"}
            </ToneDialogAction>
            <ToneDialogAction
              tone="primary"
              className="w-full"
              onClick={() => {
                if (draft.trim()) setName(draft.trim());
                setOpen(false);
              }}
            >
              {isZh ? "保存" : "Save"}
            </ToneDialogAction>
          </div>
        }
      >
        <ToneInput
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="rounded-full"
        />
      </ToneDialog>
    </div>
  );
}

/* ==========================================================================
 * 12. Arrive — Page-Lean Frosted Glass Toast over Hairline Grid
 * ========================================================================== */

function ToasterDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const idxRef = React.useRef(0);
  const samples = isZh
    ? [
        { title: "日程已创建", description: "周五 6 月 12 日 10:00" },
        { title: "消息已发送", description: "已推送至设计团队全员" },
        { title: "账单已寄出", description: "春季发布计划 · ¥2,400" },
      ]
    : [
        { title: "Event created", description: "Friday, June 12 at 10:00" },
        { title: "Message sent", description: "To the whole design team" },
        { title: "Invoice sent", description: "Spring launch · $240.00" },
      ];

  const trigger = () => {
    const item = samples[idxRef.current++ % samples.length]!;
    toneToast({
      title: item.title,
      description: item.description,
      tone: "info",
    });
  };

  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <CenteredHairlineGrid />
      <ToneButton
        variant="glass"
        size="lg"
        className="h-12 gap-2 px-6 text-[15px] font-semibold"
        onClick={trigger}
      >
        <Bell className="size-4" strokeWidth={1.75} />
        <span>{isZh ? "发送通知" : "Notify"}</span>
      </ToneButton>
      <ToneToaster position="top-right" />
    </div>
  );
}

/* ==========================================================================
 * 13. Type — Clear Glass Input over Hairline Grid
 * ========================================================================== */

function InputDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [val, setVal] = React.useState("");

  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <CenteredHairlineGrid />
      <div className="w-72">
        <ToneInput
          surface="glass"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder={isZh ? "搜索命令或输入内容…" : "Type to bend the grid…"}
          className="rounded-full"
        />
      </div>
    </div>
  );
}

/* ==========================================================================
 * 14. Part — Glass Accordion
 * ========================================================================== */

function AccordionDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";

  return (
    <div className="w-full max-w-md">
      <ToneAccordion
        variant="glass"
        defaultValue={["engine"]}
        items={[
          {
            id: "engine",
            title: isZh ? "纯 CSS 精工浮层玻璃" : "Pure CSS overlay glass",
            content: isZh
              ? "所有浮层只使用纯 CSS 毛玻璃，布局保持克制中性面，静止时零渲染开销。"
              : "Every overlay is pure CSS frosted glass over restrained neutral panels, with zero draw cost at rest.",
          },
          {
            id: "fallback",
            title: isZh ? "无毛玻璃时如何降级？" : "What happens without blur?",
            content: isZh
              ? "在不支持毛玻璃或开启减少透明时自动保留干净的实色降级，布局与可读性零损伤。"
              : "Every component keeps its crisp plain-CSS look automatically with zero blank boxes.",
          },
        ]}
      />
    </div>
  );
}

/* ==========================================================================
 * 15. Unfold — Frosted Glass Popover over Hairline Grid
 * ========================================================================== */

function PopoverDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";

  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <CenteredHairlineGrid />
      <TonePopover
        trigger={
          <ToneButton
            variant="glass"
            size="lg"
            className="h-12 gap-2 px-6 text-[15px] font-semibold"
          >
            <SlidersHorizontal className="size-4" strokeWidth={1.75} />
            <span>{isZh ? "浮层玻璃" : "Overlay Glass"}</span>
          </ToneButton>
        }
      >
        <div className="w-52 p-1 text-sm">
          <p className="font-medium text-[var(--tone-ink)]">
            {isZh ? "磨砂浮层玻璃" : "Frosted overlay glass"}
          </p>
        </div>
      </TonePopover>
    </div>
  );
}

/* ==========================================================================
 * 16. Open — Frosted Glass Dropdown Menu over Hairline Grid
 * ========================================================================== */

function DropdownMenuDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [last, setLast] = React.useState<string | null>(null);

  return (
    <div className="relative isolate flex h-72 w-full max-w-xl flex-col items-center justify-center gap-3">
      <CenteredHairlineGrid />
      <ToneDropdownMenu
        trigger={
          <ToneButton
            variant="glass"
            size="lg"
            className="h-12 gap-2 px-6 text-[15px] font-semibold"
          >
            <span>{last ?? (isZh ? "快速操作" : "Actions")}</span>
          </ToneButton>
        }
        items={
          isZh
            ? [
                { id: "dup", label: "创建副本", onSelect: () => setLast("已创建副本") },
                { id: "share", label: "复制分享链接", onSelect: () => setLast("已复制链接") },
                { id: "archive", label: "归档项目", onSelect: () => setLast("已归档") },
              ]
            : [
                { id: "dup", label: "Duplicate", onSelect: () => setLast("Duplicated") },
                { id: "share", label: "Copy link", onSelect: () => setLast("Link copied") },
                { id: "archive", label: "Archive", onSelect: () => setLast("Archived") },
              ]
        }
      />
    </div>
  );
}

/* ==========================================================================
 * Registry Map for Flagship Liquid Glass Demos
 * ========================================================================== */

export interface FlagshipDemoRecord {
  Component: React.ComponentType<{ locale: Locale }>;
  /** Whether the tile stage supports the global Quick TempoSwitch. */
  tempo?: boolean;
  /** Copy-ready TSX usage shown in the Code tab on the component detail page. */
  source: string;
}

export const FLAGSHIP_LIQUID_DEMOS: Record<string, FlagshipDemoRecord> = {
  button: {
    Component: ButtonDemo,
    tempo: true,
    source: `import { ToneButton } from '@/components/ui/button'
import { Play, Pause } from 'lucide-react'
import { useState } from 'react'

export function ClearGlassButtonDemo() {
  const [playing, setPlaying] = useState(false)
  return (
    <ToneButton
      variant="glass"
      size="lg"
      swapKey={playing ? 'pause' : 'play'}
      onClick={() => setPlaying((v) => !v)}
      className="h-16 gap-2.5 px-8 text-lg font-semibold"
    >
      {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
      <span>{playing ? 'Pause' : 'Play'}</span>
    </ToneButton>
  )
}`,
  },
  "liquid-action-button": {
    Component: ActionButtonDemo,
    tempo: true,
    source: `import { ToneActionButton } from '@/components/ui/action-button'
import { useState } from 'react'

export function DeployActionDemo() {
  const [state, setState] = useState<'idle' | 'pending' | 'success'>('idle')
  const deploy = () => {
    setState('pending')
    setTimeout(() => setState('success'), 1200)
  }
  return (
    <ToneActionButton
      variant="primary"
      state={state}
      pendingLabel="Deploying"
      successLabel="Deployed"
      onClick={deploy}
    >
      Deploy to production
    </ToneActionButton>
  )
}`,
  },
  tabs: {
    Component: TabsDemo,
    source: `import { ToneSegmentedControl } from '@/components/ui/segmented-control'
import { useState } from 'react'

export function RangeSegmentedDemo() {
  const [range, setRange] = useState<'day' | 'week' | 'month' | 'year'>('week')
  return (
    <ToneSegmentedControl
      ariaLabel="Range"
      size="md"
      value={range}
      onChange={setRange}
      options={[
        { value: 'day', label: 'Day' },
        { value: 'week', label: 'Week' },
        { value: 'month', label: 'Month' },
        { value: 'year', label: 'Year' },
      ]}
    />
  )
}`,
  },
  "slide-to-confirm": {
    Component: SlideToConfirmDemo,
    source: `import { ToneSlideToConfirm } from '@/components/ui/slide-to-confirm'

export function SlideToStopDemo() {
  return (
    <ToneSlideToConfirm
      size="lg"
      fill={false}
      successLabel="Stopped"
      onConfirm={() => {}}
    >
      Slide to stop
    </ToneSlideToConfirm>
  )
}`,
  },
  card: {
    Component: CardDemo,
    source: `import { ToneCard } from '@/components/ui/card'

export function FrostedRadialCardDemo() {
  return (
    <ToneCard variant="glass" className="flex size-44 flex-col justify-between p-4">
      <div>
        <p className="text-[13px] font-semibold">Tokyo</p>
        <p className="mt-0.5 text-[44px] leading-none font-light">22°</p>
      </div>
      <div className="text-xs font-semibold">
        <p>Clear</p>
        <p className="opacity-60">H:24° L:16°</p>
      </div>
    </ToneCard>
  )
}`,
  },
  slider: {
    Component: SliderDemo,
    source: `import { ToneSlider } from '@/components/ui/slider'
import { useState } from 'react'

export function BrightnessSliderDemo() {
  const [value, setValue] = useState(48)
  return (
    <ToneSlider
      value={value}
      onValueChange={setValue}
      min={0}
      max={100}
      showValue={false}
      showDragTooltip={false}
      aria-label="Brightness"
    />
  )
}`,
  },
  switch: {
    Component: SwitchDemo,
    source: `import { ToneSwitch } from '@/components/ui/switch'
import { useState } from 'react'

export function NotificationsSwitchDemo() {
  const [on, setOn] = useState(true)
  return (
    <ToneSwitch
      checked={on}
      onCheckedChange={setOn}
      label="Notifications"
      description="Banners and sounds"
    />
  )
}`,
  },
  checkbox: {
    Component: CheckboxDemo,
    source: `import { ToneCheckbox } from '@/components/ui/checkbox'
import { useState } from 'react'

export function GlassCheckboxDemo() {
  const [checked, setChecked] = useState(true)
  return <ToneCheckbox checked={checked} onCheckedChange={setChecked} size="lg" label="Stay signed in" />
}`,
  },
  select: {
    Component: SelectDemo,
    tempo: true,
    source: `import { ToneSelect } from '@/components/ui/select'
import { useState } from 'react'

export function DeliverySelectDemo() {
  const [value, setValue] = useState('express')
  return (
    <ToneSelect
      value={value}
      onValueChange={setValue}
      size="lg"
      options={[
        { value: 'standard', label: 'Standard' },
        { value: 'express', label: 'Express' },
        { value: 'same-day', label: 'Same day' },
      ]}
    />
  )
}`,
  },
  "button-group": {
    Component: ButtonGroupDemo,
    tempo: true,
    source: `import { ToneButton } from '@/components/ui/button'
import { ToneButtonGroup } from '@/components/ui/button-group'

export function GlassToolbarDemo() {
  return (
    <ToneButtonGroup attached>
      <ToneButton variant="secondary">Archive</ToneButton>
      <ToneButton variant="secondary">Report</ToneButton>
    </ToneButtonGroup>
  )
}`,
  },
  dialog: {
    Component: DialogDemo,
    source: `import { ToneButton } from '@/components/ui/button'
import { ToneDialog, ToneDialogAction } from '@/components/ui/dialog'
import { ToneInput } from '@/components/ui/input'
import { useState } from 'react'

export function RenameBoardDialogDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <ToneButton variant="glass" size="lg" onClick={() => setOpen(true)}>
        Spring launch
      </ToneButton>
      <ToneDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Rename Board"
        description="Everyone on the team will see the new name."
        footer={
          <div className="grid w-full grid-cols-2 gap-2.5">
            <ToneDialogAction tone="default" onClick={() => setOpen(false)}>Cancel</ToneDialogAction>
            <ToneDialogAction tone="primary" onClick={() => setOpen(false)}>Save</ToneDialogAction>
          </div>
        }
      >
        <ToneInput defaultValue="Spring launch" className="rounded-full" />
      </ToneDialog>
    </>
  )
}`,
  },
  toaster: {
    Component: ToasterDemo,
    source: `import { ToneButton } from '@/components/ui/button'
import { ToneToaster, toneToast } from '@/components/ui/toaster'

export function ToastDemo() {
  return (
    <>
      <ToneButton
        variant="glass"
        size="lg"
        onClick={() => toneToast({ title: 'Event created', description: 'Friday, June 12 at 10:00' })}
      >
        Notify
      </ToneButton>
      <ToneToaster position="top-right" />
    </>
  )
}`,
  },
  input: {
    Component: InputDemo,
    source: `import { ToneInput } from '@/components/ui/input'

export function GlassInputDemo() {
  return <ToneInput surface="glass" placeholder="Type to bend the grid…" className="rounded-full" />
}`,
  },
  accordion: {
    Component: AccordionDemo,
    source: `import { ToneAccordion } from '@/components/ui/accordion'

export function GlassAccordionDemo() {
  return (
    <ToneAccordion
      defaultValue={['engine']}
      items={[
        { value: 'engine', title: 'Pure CSS overlay glass', content: 'Zero draw cost at rest.' },
        { value: 'fallback', title: 'Solid fallback', content: 'Plain solid look without blur.' },
      ]}
    />
  )
}`,
  },
  popover: {
    Component: PopoverDemo,
    tempo: true,
    source: `import { ToneButton } from '@/components/ui/button'
import { TonePopover } from '@/components/ui/popover'

export function GlassPopoverDemo() {
  return (
    <TonePopover trigger={<ToneButton variant="glass" size="lg">Optics</ToneButton>}>
      <div className="w-60 p-1 text-sm">Refracts live DOM behind the floating pane.</div>
    </TonePopover>
  )
}`,
  },
  "dropdown-menu": {
    Component: DropdownMenuDemo,
    tempo: true,
    source: `import { ToneButton } from '@/components/ui/button'
import { ToneDropdownMenu } from '@/components/ui/dropdown-menu'

export function GlassMenuDemo() {
  return (
    <ToneDropdownMenu
      trigger={<ToneButton variant="glass" size="lg">Actions</ToneButton>}
      items={[
        { id: 'dup', label: 'Duplicate' },
        { id: 'share', label: 'Copy link' },
        { id: 'archive', label: 'Archive' },
      ]}
    />
  )
}`,
  },
};
