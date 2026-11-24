import {
  Check,
  Clock,
  FileText,
  Flame,
  Globe,
  Headphones,
  MessageSquare,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Send,
  SkipBack,
  SkipForward,
  Timer,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  AcrAcrylicPane,
  AcrBadge,
  AcrButton,
  AcrIcon,
  AcrInput,
  AcrNavItem,
  AcrToggle,
  type AcrLocale,
} from "../primitives";

type ClockSection = "focus" | "stopwatch" | "world" | "notes";

interface FocusTask {
  id: string;
  label: { zh: string; en: string };
  estimate: string;
  done: boolean;
}

interface TeamNote {
  id: string;
  author: string;
  status: { zh: string; en: string };
  time: string;
  tone: "accent" | "teal" | "amber";
  message: { zh: string; en: string };
}

interface AmbientTrack {
  id: string;
  title: { zh: string; en: string };
  artist: string;
  mood: { zh: string; en: string };
}

const INITIAL_TASKS: FocusTask[] = [
  {
    id: "ft1",
    label: { zh: "完成 Q4 产品路线图核心章节", en: "Draft core Q4 product roadmap chapter" },
    estimate: "25m",
    done: false,
  },
  {
    id: "ft2",
    label: { zh: "回复客户交互走查反馈邮件", en: "Reply to client prototype walkthrough notes" },
    estimate: "15m",
    done: true,
  },
  {
    id: "ft3",
    label: { zh: "整理季度设计资源归档目录", en: "Organize quarterly asset archive folders" },
    estimate: "20m",
    done: false,
  },
];

const INITIAL_TEAM_NOTES: TeamNote[] = [
  {
    id: "tn1",
    author: "Lin Qiao",
    status: { zh: "专注中", en: "In Focus" },
    time: "10:15",
    tone: "accent",
    message: {
      zh: "正在进行 45 分钟深度写作时段，11:00 后恢复即时消息回复。",
      en: "Running a 45-minute deep-writing block; back on messages after 11:00.",
    },
  },
  {
    id: "tn2",
    author: "Elena Sato",
    status: { zh: "空闲在线", en: "Available" },
    time: "10:28",
    tone: "teal",
    message: {
      zh: "已完成客户演示文稿第二版修订，文档已同步至共享云盘。",
      en: "Finished second pass on the client keynote; synced to Shared Drive.",
    },
  },
  {
    id: "tn3",
    author: "Marcus Chen",
    status: { zh: "文档评审", en: "Reviewing" },
    time: "10:36",
    tone: "amber",
    message: {
      zh: "下午 14:00 同步会前请确认各自里程碑时间节点。",
      en: "Please confirm milestone dates ahead of our 14:00 roadmap sync.",
    },
  },
];

const AMBIENT_TRACKS: AmbientTrack[] = [
  {
    id: "tr1",
    title: { zh: "天窗微雨", en: "Rain on Skylight" },
    artist: "Quiet Field",
    mood: { zh: "雨声白噪", en: "Soft Rain" },
  },
  {
    id: "tr2",
    title: { zh: "暖调电钢琴", en: "Warm Rhodes Study" },
    artist: "Harbor Lo-Fi",
    mood: { zh: "轻爵士", en: "Chill Keys" },
  },
  {
    id: "tr3",
    title: { zh: "午后图书馆", en: "Quiet Library Piano" },
    artist: "Sora Ensemble",
    mood: { zh: "古典纯音", en: "Solo Piano" },
  },
];

const WORLD_CITIES = [
  { id: "sh", name: { zh: "上海", en: "Shanghai" }, offset: 8, baseHour: 10 },
  { id: "sf", name: { zh: "旧金山", en: "San Francisco" }, offset: -8, baseHour: 18 },
  { id: "ldn", name: { zh: "伦敦", en: "London" }, offset: 0, baseHour: 2 },
  { id: "tyo", name: { zh: "东京", en: "Tokyo" }, offset: 9, baseHour: 11 },
];

function formatCountdown(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatStopwatch(tenths: number): string {
  const totalSec = Math.floor(tenths / 10);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  const d = tenths % 10;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${d}`;
}

export default function FrostedAcrylicFluentContentOrChat({
  locale = "zh",
}: {
  locale?: AcrLocale;
}) {
  const isZh = locale === "zh";

  const [section, setSection] = React.useState<ClockSection>("focus");
  const [presetMinutes, setPresetMinutes] = React.useState<25 | 45 | 60>(25);
  const [remainingSec, setRemainingSec] = React.useState(25 * 60);
  const [isRunning, setIsRunning] = React.useState(false);
  const [includeBreak, setIncludeBreak] = React.useState(true);

  const [tasks, setTasks] = React.useState<FocusTask[]>(INITIAL_TASKS);
  const [activeTaskId, setActiveTaskId] = React.useState("ft1");
  const [taskDraft, setTaskDraft] = React.useState("");

  const [swTenths, setSwTenths] = React.useState(0);
  const [swRunning, setSwRunning] = React.useState(false);
  const [laps, setLaps] = React.useState<string[]>(["00:42.3", "01:18.7"]);

  const [worldShift, setWorldShift] = React.useState(0);

  const [trackIdx, setTrackIdx] = React.useState(0);
  const [musicPlaying, setMusicPlaying] = React.useState(true);
  const [musicVolume, setMusicVolume] = React.useState(62);

  const [teamNotes, setTeamNotes] = React.useState<TeamNote[]>(INITIAL_TEAM_NOTES);
  const [noteDraft, setNoteDraft] = React.useState("");

  React.useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning]);

  React.useEffect(() => {
    if (!swRunning) return;
    const id = window.setInterval(() => {
      setSwTenths((prev) => prev + 1);
    }, 100);
    return () => window.clearInterval(id);
  }, [swRunning]);

  const totalSec = presetMinutes * 60;
  const elapsedRatio = totalSec > 0 ? (totalSec - remainingSec) / totalSec : 0;
  const ringRadius = 78;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - elapsedRatio);

  const activeTask = tasks.find((t) => t.id === activeTaskId) ?? tasks[0];
  const currentTrack = AMBIENT_TRACKS[trackIdx] ?? AMBIENT_TRACKS[0];

  const handleSelectPreset = (mins: 25 | 45 | 60) => {
    setPresetMinutes(mins);
    setRemainingSec(mins * 60);
    setIsRunning(false);
  };

  const handleResetTimer = () => {
    setIsRunning(false);
    setRemainingSec(presetMinutes * 60);
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = taskDraft.trim();
    if (!trimmed) return;
    const item: FocusTask = {
      id: `ft-${Date.now()}`,
      label: { zh: trimmed, en: trimmed },
      estimate: `${presetMinutes}m`,
      done: false,
    };
    setTasks((prev) => [...prev, item]);
    setActiveTaskId(item.id);
    setTaskDraft("");
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const handlePostNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteDraft.trim();
    if (!trimmed) return;
    setTeamNotes((prev) => [
      {
        id: `tn-${Date.now()}`,
        author: isZh ? "林乔 · 当前用户" : "Lin Qiao · You",
        status: { zh: isRunning ? "专注中" : "在线", en: isRunning ? "In Focus" : "Online" },
        time: isZh ? "刚刚" : "Now",
        tone: isRunning ? "accent" : "teal",
        message: { zh: trimmed, en: trimmed },
      },
      ...prev,
    ]);
    setNoteDraft("");
  };

  return (
    <div className="acr-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-[1180px]">
        <AcrAcrylicPane surface="mica" padded={false}>
          {/* Top App Header */}
          <div className="acr-mica-alt flex flex-wrap items-center justify-between gap-3 border-b border-[var(--acr-border)] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)]">
                <AcrIcon icon={Clock} size="sm" />
              </span>
              <div>
                <div className="acr-mono text-[10px] font-semibold tracking-[0.11em] text-[var(--acr-accent-text)]">
                  FLUENTDESK 11 · CLOCK & FOCUS
                </div>
                <h1 className="acr-display text-base font-bold text-[var(--acr-ink)] sm:text-lg">
                  {isZh ? "专注时钟工坊与团队状态" : "Focus Sessions, Clock & Team Feed"}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <AcrBadge tone={isRunning ? "accent" : "teal"}>
                <span className="acr-pulse-halo h-1.5 w-1.5 rounded-full bg-current" />
                {isRunning
                  ? isZh
                    ? "专注计时进行中"
                    : "FOCUS ACTIVE"
                  : isZh
                    ? "准备就绪"
                    : "READY"}
              </AcrBadge>
              <AcrBadge tone="amber">
                <AcrIcon icon={Flame} size="xs" />
                {isZh ? "连续专注 5 天" : "5-Day Streak"}
              </AcrBadge>
            </div>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Left Acrylic Navigation Pane with 3px Vertical Fluent Cobalt Pill */}
            <aside className="flex flex-col justify-between gap-4 border-b border-[var(--acr-border-faint)] bg-[var(--acr-pane)] p-3.5 lg:col-span-3 lg:border-r lg:border-b-0">
              <div className="space-y-1">
                <div className="px-2.5 pb-1 text-[11px] font-semibold text-[var(--acr-ink-muted)]">
                  {isZh ? "时钟工具" : "Clock Suite"}
                </div>
                <AcrNavItem
                  icon={Clock}
                  label={isZh ? "专注时段" : "Focus Sessions"}
                  badge={`${presetMinutes}m`}
                  active={section === "focus"}
                  onClick={() => setSection("focus")}
                />
                <AcrNavItem
                  icon={Timer}
                  label={isZh ? "秒表计时" : "Stopwatch"}
                  active={section === "stopwatch"}
                  onClick={() => setSection("stopwatch")}
                />
                <AcrNavItem
                  icon={Globe}
                  label={isZh ? "世界时钟" : "World Clock"}
                  badge={WORLD_CITIES.length}
                  active={section === "world"}
                  onClick={() => setSection("world")}
                />
                <AcrNavItem
                  icon={FileText}
                  label={isZh ? "每日随记" : "Daily Notes"}
                  badge={teamNotes.length}
                  active={section === "notes"}
                  onClick={() => setSection("notes")}
                />
              </div>

              {/* Daily Focus Progress Card */}
              <div className="acr-layer space-y-2.5 p-3.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--acr-ink)]">
                  <span>{isZh ? "今日专注进度" : "Daily Progress"}</span>
                  <span className="acr-mono text-[var(--acr-teal-text)]">63%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--acr-bg-deep)]">
                  <div className="h-full w-[63%] rounded-full bg-[var(--acr-teal-fill)]" />
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                  <div className="acr-well px-2 py-1.5">
                    <div className="text-[var(--acr-ink-muted)]">
                      {isZh ? "已完成" : "Completed"}
                    </div>
                    <div className="acr-mono font-bold text-[var(--acr-ink)]">1h 15m</div>
                  </div>
                  <div className="acr-well px-2 py-1.5">
                    <div className="text-[var(--acr-ink-muted)]">
                      {isZh ? "每日目标" : "Daily Goal"}
                    </div>
                    <div className="acr-mono font-bold text-[var(--acr-ink)]">2h 00m</div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Center Interactive Stage */}
            <main className="min-w-0 space-y-5 p-4 sm:p-5 lg:col-span-5">
              {section === "focus" ? (
                <>
                  {/* Focus Ring SVG Card */}
                  <div className="acr-layer flex flex-col items-center gap-4 p-5 text-center">
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {([25, 45, 60] as const).map((mins) => (
                        <AcrButton
                          key={mins}
                          size="sm"
                          variant={presetMinutes === mins ? "accent" : "acrylic"}
                          onClick={() => handleSelectPreset(mins)}
                        >
                          {mins} {isZh ? "分钟" : "min"}
                        </AcrButton>
                      ))}
                    </div>

                    {/* SVG Focus Ring */}
                    <div className="relative flex h-48 w-48 items-center justify-center">
                      <svg
                        viewBox="0 0 200 200"
                        className="h-full w-full -rotate-90"
                        aria-hidden="true"
                      >
                        <circle
                          cx="100"
                          cy="100"
                          r={ringRadius}
                          fill="none"
                          stroke="var(--acr-border)"
                          strokeWidth="10"
                        />
                        <circle
                          cx="100"
                          cy="100"
                          r={ringRadius}
                          fill="none"
                          stroke="var(--acr-accent)"
                          strokeWidth="10"
                          strokeLinecap="round"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringOffset}
                          className="acr-transition"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
                        <div className="acr-mono text-3xl font-bold tracking-tight text-[var(--acr-ink)]">
                          {formatCountdown(remainingSec)}
                        </div>
                        <div className="mt-1 max-w-[130px] truncate text-[11px] font-medium text-[var(--acr-ink-muted)]">
                          {activeTask
                            ? isZh
                              ? activeTask.label.zh
                              : activeTask.label.en
                            : isZh
                              ? "自由专注"
                              : "Open Focus"}
                        </div>
                        {includeBreak ? (
                          <span className="mt-1.5 rounded-full bg-[var(--acr-teal-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--acr-teal-text)]">
                            {isZh ? "含 5 分钟休息" : "+5m break"}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <AcrButton variant="accent" onClick={() => setIsRunning((prev) => !prev)}>
                        <AcrIcon icon={isRunning ? Pause : Play} size="sm" />
                        {isRunning
                          ? isZh
                            ? "暂停专注"
                            : "Pause Session"
                          : isZh
                            ? "开始专注"
                            : "Start Focus"}
                      </AcrButton>
                      <AcrButton variant="acrylic" onClick={handleResetTimer}>
                        <AcrIcon icon={RotateCcw} size="sm" />
                        {isZh ? "重置" : "Reset"}
                      </AcrButton>
                    </div>

                    <div className="w-full pt-1 text-left">
                      <AcrToggle
                        checked={includeBreak}
                        onChange={setIncludeBreak}
                        label={isZh ? "自动安排 5 分钟护眼休息" : "Schedule 5-minute break"}
                        description={
                          isZh
                            ? "每完成一段专注计时后温和提醒起身舒展"
                            : "Gently cue a short stretch when your timer finishes"
                        }
                      />
                    </div>
                  </div>

                  {/* Interactive Focus Task Checklist */}
                  <div className="acr-layer space-y-3 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="acr-display text-sm font-bold text-[var(--acr-ink)]">
                        {isZh ? "本时段专注任务" : "Session Tasks"}
                      </h2>
                      <AcrBadge tone="neutral">
                        {tasks.filter((t) => t.done).length}/{tasks.length}
                      </AcrBadge>
                    </div>

                    <div className="space-y-1.5">
                      {tasks.map((task) => {
                        const isActiveTask = task.id === activeTaskId;
                        return (
                          <div
                            key={task.id}
                            className={`acr-transition relative flex items-center justify-between gap-2 rounded-[8px] border px-3 py-2 ${
                              isActiveTask
                                ? "border-[var(--acr-rim-reveal)] bg-[var(--acr-bg-active)]"
                                : "border-[var(--acr-border-faint)] bg-[var(--acr-bg-surface)]"
                            }`}
                          >
                            {isActiveTask ? (
                              <span
                                aria-hidden="true"
                                className="absolute top-2 bottom-2 left-0 w-[3px] rounded-r-full bg-[var(--acr-accent)]"
                              />
                            ) : null}
                            <div className="flex min-w-0 flex-1 items-center gap-2.5">
                              <button
                                type="button"
                                aria-label={isZh ? task.label.zh : task.label.en}
                                onClick={() => handleToggleTask(task.id)}
                                className={`flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border ${
                                  task.done
                                    ? "border-transparent bg-[var(--acr-teal-fill)] text-[var(--acr-on-teal)]"
                                    : "border-[var(--acr-border-strong)] bg-[var(--acr-bg-card)]"
                                }`}
                              >
                                {task.done ? <AcrIcon icon={Check} size="xs" /> : null}
                              </button>
                              <button
                                type="button"
                                onClick={() => setActiveTaskId(task.id)}
                                className={`min-w-0 flex-1 cursor-pointer truncate text-left text-xs ${
                                  task.done
                                    ? "text-[var(--acr-ink-muted)] line-through"
                                    : "font-semibold text-[var(--acr-ink)]"
                                }`}
                              >
                                {isZh ? task.label.zh : task.label.en}
                              </button>
                            </div>
                            <span className="acr-mono shrink-0 text-[10.5px] text-[var(--acr-ink-muted)]">
                              {task.estimate}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <form onSubmit={handleAddTask} className="flex items-center gap-2">
                      <div className="min-w-0 flex-1">
                        <AcrInput
                          aria-label={isZh ? "新增专注任务" : "Add focus task"}
                          placeholder={isZh ? "添加一条专注任务…" : "Add a focus task…"}
                          value={taskDraft}
                          onChange={(e) => setTaskDraft(e.target.value)}
                        />
                      </div>
                      <AcrButton
                        type="submit"
                        size="sm"
                        variant="accent"
                        disabled={!taskDraft.trim()}
                      >
                        <AcrIcon icon={Plus} size="xs" />
                        {isZh ? "加入" : "Add"}
                      </AcrButton>
                    </form>
                  </div>
                </>
              ) : null}

              {section === "stopwatch" ? (
                <div className="acr-layer space-y-5 p-5 text-center">
                  <div className="acr-mono text-4xl font-bold text-[var(--acr-ink)] sm:text-5xl">
                    {formatStopwatch(swTenths)}
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <AcrButton variant="accent" onClick={() => setSwRunning((v) => !v)}>
                      <AcrIcon icon={swRunning ? Pause : Play} size="sm" />
                      {swRunning ? (isZh ? "暂停" : "Pause") : isZh ? "开始计时" : "Start"}
                    </AcrButton>
                    <AcrButton
                      variant="acrylic"
                      onClick={() => setLaps((prev) => [formatStopwatch(swTenths), ...prev])}
                    >
                      {isZh ? "计次" : "Lap"}
                    </AcrButton>
                    <AcrButton
                      variant="ghost"
                      onClick={() => {
                        setSwRunning(false);
                        setSwTenths(0);
                        setLaps([]);
                      }}
                    >
                      <AcrIcon icon={RotateCcw} size="sm" />
                      {isZh ? "清零" : "Reset"}
                    </AcrButton>
                  </div>
                  <div className="space-y-1.5 text-left">
                    <div className="text-xs font-semibold text-[var(--acr-ink-muted)]">
                      {isZh ? "分段计次记录" : "Recorded Laps"}
                    </div>
                    {laps.length === 0 ? (
                      <div className="acr-well px-3 py-4 text-center text-xs text-[var(--acr-ink-muted)]">
                        {isZh ? "点击「计次」记录分段时间" : "Tap Lap to record split times"}
                      </div>
                    ) : (
                      laps.map((lap, idx) => (
                        <div
                          key={`${lap}-${idx}`}
                          className="acr-well flex items-center justify-between px-3 py-2 text-xs"
                        >
                          <span className="font-semibold text-[var(--acr-ink-sub)]">
                            {isZh ? `第 ${laps.length - idx} 圈` : `Lap ${laps.length - idx}`}
                          </span>
                          <span className="acr-mono font-bold text-[var(--acr-ink)]">{lap}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ) : null}

              {section === "world" ? (
                <div className="acr-layer space-y-4 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="acr-display text-sm font-bold text-[var(--acr-ink)]">
                      {isZh ? "跨时区协作对照" : "Global Collaboration Clocks"}
                    </h2>
                    <AcrBadge tone="accent">
                      {worldShift === 0 ? (isZh ? "当前时刻" : "Current Time") : `+${worldShift}h`}
                    </AcrBadge>
                  </div>

                  <div className="acr-well space-y-2 p-3">
                    <div className="flex items-center justify-between text-xs">
                      <label
                        htmlFor="world-clock-shift"
                        className="font-semibold text-[var(--acr-ink)]"
                      >
                        {isZh ? "向后推演会议时间" : "Preview Meeting Offset"}
                      </label>
                      <span className="acr-mono font-semibold text-[var(--acr-accent-text)]">
                        +{worldShift}h
                      </span>
                    </div>
                    <input
                      id="world-clock-shift"
                      type="range"
                      min={0}
                      max={12}
                      value={worldShift}
                      onChange={(e) => setWorldShift(Number(e.target.value))}
                      className="w-full cursor-pointer accent-[var(--acr-accent)]"
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {WORLD_CITIES.map((city) => {
                      const hour = (city.baseHour + worldShift) % 24;
                      const isDay = hour >= 8 && hour <= 19;
                      return (
                        <div key={city.id} className="acr-well space-y-1 p-3.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[var(--acr-ink)]">
                              {isZh ? city.name.zh : city.name.en}
                            </span>
                            <AcrBadge tone={isDay ? "teal" : "neutral"}>
                              {isDay ? (isZh ? "工作时段" : "Daytime") : isZh ? "晚间" : "Evening"}
                            </AcrBadge>
                          </div>
                          <div className="acr-mono text-2xl font-bold text-[var(--acr-ink)]">
                            {String(hour).padStart(2, "0")}:42
                          </div>
                          <div className="acr-mono text-[10.5px] text-[var(--acr-ink-muted)]">
                            UTC{city.offset >= 0 ? `+${city.offset}` : city.offset}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {section === "notes" ? (
                <div className="acr-layer space-y-3 p-5">
                  <h2 className="acr-display text-sm font-bold text-[var(--acr-ink)]">
                    {isZh ? "今日专注复盘要点" : "Daily Focus Reflections"}
                  </h2>
                  <div className="space-y-2.5">
                    {teamNotes.map((entry) => (
                      <article key={entry.id} className="acr-well space-y-1 p-3">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-[var(--acr-ink)]">{entry.author}</span>
                          <span className="acr-mono text-[10.5px] text-[var(--acr-ink-muted)]">
                            {entry.time}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--acr-ink-sub)]">
                          {isZh ? entry.message.zh : entry.message.en}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              ) : null}
            </main>

            {/* Right Column: Integrated Media Mini-Player + Live Team Status Feed */}
            <aside className="flex min-w-0 flex-col justify-between gap-4 border-t border-[var(--acr-border-faint)] bg-[var(--acr-pane)] p-4 sm:p-5 lg:col-span-4 lg:border-t-0 lg:border-l">
              {/* Integrated Ambient Media Mini-Player */}
              <div className="acr-layer space-y-3.5 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[var(--acr-accent-fill)] text-[var(--acr-on-accent)]">
                      <AcrIcon icon={Headphones} size="sm" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-[var(--acr-ink)]">
                        {isZh ? currentTrack.title.zh : currentTrack.title.en}
                      </div>
                      <div className="truncate text-[11px] text-[var(--acr-ink-muted)]">
                        {currentTrack.artist}
                      </div>
                    </div>
                  </div>
                  <AcrBadge tone="accent">
                    {isZh ? currentTrack.mood.zh : currentTrack.mood.en}
                  </AcrBadge>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <AcrButton
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        setTrackIdx(
                          (prev) => (prev - 1 + AMBIENT_TRACKS.length) % AMBIENT_TRACKS.length
                        )
                      }
                      className="px-2"
                    >
                      <AcrIcon icon={SkipBack} size="xs" />
                    </AcrButton>
                    <AcrButton
                      size="sm"
                      variant="accent"
                      onClick={() => setMusicPlaying((prev) => !prev)}
                      className="px-3"
                    >
                      <AcrIcon icon={musicPlaying ? Pause : Play} size="xs" />
                      {musicPlaying ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}
                    </AcrButton>
                    <AcrButton
                      size="sm"
                      variant="ghost"
                      onClick={() => setTrackIdx((prev) => (prev + 1) % AMBIENT_TRACKS.length)}
                      className="px-2"
                    >
                      <AcrIcon icon={SkipForward} size="xs" />
                    </AcrButton>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <AcrIcon icon={Volume2} size="xs" className="text-[var(--acr-ink-muted)]" />
                    <input
                      aria-label={isZh ? "背景音音量" : "Ambient sound volume"}
                      type="range"
                      min={0}
                      max={100}
                      value={musicVolume}
                      onChange={(e) => setMusicVolume(Number(e.target.value))}
                      className="w-20 cursor-pointer accent-[var(--acr-accent)]"
                    />
                  </div>
                </div>
              </div>

              {/* Team Status & Notes Composer */}
              <div className="acr-layer flex flex-1 flex-col justify-between gap-3.5 p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[var(--acr-border-faint)] pb-2.5">
                    <div className="flex items-center gap-2">
                      <AcrIcon
                        icon={MessageSquare}
                        size="sm"
                        className="text-[var(--acr-accent-text)]"
                      />
                      <h2 className="acr-display text-sm font-bold text-[var(--acr-ink)]">
                        {isZh ? "团队专注动态" : "Team Status & Notes"}
                      </h2>
                    </div>
                    <AcrBadge tone="neutral">{teamNotes.length}</AcrBadge>
                  </div>

                  <div className="space-y-2">
                    {teamNotes.slice(0, 4).map((note) => (
                      <article key={note.id} className="acr-well space-y-1 p-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-xs font-bold text-[var(--acr-ink)]">
                            {note.author}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <AcrBadge tone={note.tone}>
                              {isZh ? note.status.zh : note.status.en}
                            </AcrBadge>
                            <span className="acr-mono text-[10px] text-[var(--acr-ink-muted)]">
                              {note.time}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--acr-ink-sub)]">
                          {isZh ? note.message.zh : note.message.en}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={handlePostNote}
                  className="space-y-2.5 border-t border-[var(--acr-border-faint)] pt-3"
                >
                  <AcrInput
                    label={isZh ? "发布一条状态或随记" : "Share a quick status note"}
                    placeholder={
                      isZh
                        ? "例如：11:30 结束专注后同步进展…"
                        : "e.g. Wrapping focus block at 11:30…"
                    }
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                  />
                  <div className="flex justify-end">
                    <AcrButton
                      type="submit"
                      size="sm"
                      variant="accent"
                      disabled={!noteDraft.trim()}
                    >
                      <AcrIcon icon={Send} size="xs" />
                      {isZh ? "发布动态" : "Post Update"}
                    </AcrButton>
                  </div>
                </form>
              </div>
            </aside>
          </div>
        </AcrAcrylicPane>
      </div>
    </div>
  );
}
