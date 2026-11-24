import {
  BatteryCharging,
  Bluetooth,
  Calendar,
  Check,
  CheckSquare,
  Clock,
  Cloud,
  CloudSun,
  Cpu,
  Folder,
  HardDrive,
  LayoutGrid,
  Mail,
  Monitor,
  Moon,
  Music,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Search,
  Settings,
  SkipBack,
  SkipForward,
  Sliders,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  Wifi,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  AcrAcrylicPane,
  AcrBadge,
  AcrButton,
  AcrIcon,
  AcrInput,
  AcrPrismMark,
  AcrRevealTile,
  type AcrLocale,
} from "../primitives";

interface WeatherCity {
  id: string;
  name: { zh: string; en: string };
  temp: string;
  condition: { zh: string; en: string };
  highLow: string;
  humidity: string;
  slots: Array<{ time: string; temp: string }>;
}

interface AgendaItem {
  id: string;
  time: string;
  duration: string;
  title: { zh: string; en: string };
  room: { zh: string; en: string };
  tone: "accent" | "teal" | "amber";
}

interface TodoItem {
  id: string;
  text: { zh: string; en: string };
  tag: { zh: string; en: string };
  done: boolean;
}

interface MediaTrack {
  id: string;
  title: string;
  artist: string;
  duration: string;
  progress: number;
}

const WEATHER_CITIES: WeatherCity[] = [
  {
    id: "shanghai",
    name: { zh: "上海", en: "Shanghai" },
    temp: "21°",
    condition: { zh: "晴间多云", en: "Partly Cloudy" },
    highLow: "H 23° · L 15°",
    humidity: "52%",
    slots: [
      { time: "12:00", temp: "22°" },
      { time: "15:00", temp: "23°" },
      { time: "18:00", temp: "19°" },
    ],
  },
  {
    id: "seattle",
    name: { zh: "西雅图", en: "Seattle" },
    temp: "14°",
    condition: { zh: "微风薄雾", en: "Light Mist" },
    highLow: "H 16° · L 9°",
    humidity: "68%",
    slots: [
      { time: "12:00", temp: "15°" },
      { time: "15:00", temp: "16°" },
      { time: "18:00", temp: "13°" },
    ],
  },
  {
    id: "tokyo",
    name: { zh: "东京", en: "Tokyo" },
    temp: "18°",
    condition: { zh: "晴朗微凉", en: "Clear Sky" },
    highLow: "H 20° · L 12°",
    humidity: "46%",
    slots: [
      { time: "12:00", temp: "19°" },
      { time: "15:00", temp: "20°" },
      { time: "18:00", temp: "16°" },
    ],
  },
];

const TODAY_AGENDA: AgendaItem[] = [
  {
    id: "ev1",
    time: "10:30",
    duration: "45m",
    title: { zh: "桌面视觉与动效评审", en: "Desktop Visual & Motion Review" },
    room: { zh: "云端会议室 A", en: "Studio Room A" },
    tone: "accent",
  },
  {
    id: "ev2",
    time: "14:00",
    duration: "60m",
    title: { zh: "Q4 产品路线图同步会", en: "Q4 Product Roadmap Sync" },
    room: { zh: "大会议室 4F", en: "Conference 4F" },
    tone: "teal",
  },
  {
    id: "ev3",
    time: "16:30",
    duration: "30m",
    title: { zh: "客户交互原型走查", en: "Client Prototype Walkthrough" },
    room: { zh: "线上演示通道", en: "Live Stage Link" },
    tone: "amber",
  },
];

const INITIAL_TODOS: TodoItem[] = [
  {
    id: "t1",
    text: { zh: "整理流光桌面 11 发布会演示稿", en: "Finalize FluentDesk 11 launch keynote" },
    tag: { zh: "工作", en: "Work" },
    done: false,
  },
  {
    id: "t2",
    text: { zh: "校对京都秋季影集云端相册", en: "Curate Kyoto autumn cloud album" },
    tag: { zh: "个人", en: "Personal" },
    done: true,
  },
  {
    id: "t3",
    text: { zh: "向设计组同步文件管理器图标包", en: "Share updated explorer icons with design" },
    tag: { zh: "协作", en: "Team" },
    done: false,
  },
];

const MEDIA_TRACKS: MediaTrack[] = [
  {
    id: "m1",
    title: "Midnight Harbor",
    artist: "Quiet Studio",
    duration: "3:42",
    progress: 48,
  },
  {
    id: "m2",
    title: "Glass Skylight",
    artist: "Northline Trio",
    duration: "4:15",
    progress: 64,
  },
  {
    id: "m3",
    title: "Autumn Tram",
    artist: "Sora Acoustic",
    duration: "2:58",
    progress: 31,
  },
];

const PINNED_APPS = [
  { id: "explorer", zh: "文件管理", en: "Files", icon: Folder },
  { id: "focus", zh: "专注时钟", en: "Focus", icon: Clock },
  { id: "mail", zh: "收件箱", en: "Mail", icon: Mail },
  { id: "calendar", zh: "日历", en: "Calendar", icon: Calendar },
  { id: "music", zh: "音乐播放", en: "Media", icon: Music },
  { id: "settings", zh: "系统设置", en: "Settings", icon: Settings },
];

export default function FrostedAcrylicFluentLanding({ locale = "zh" }: { locale?: AcrLocale }) {
  const isZh = locale === "zh";

  const [activeDesktop, setActiveDesktop] = React.useState<"studio" | "focus">("studio");
  const [cityId, setCityId] = React.useState("shanghai");
  const [selectedEventId, setSelectedEventId] = React.useState("ev1");
  const [joinedEventId, setJoinedEventId] = React.useState<string | null>(null);

  const [todos, setTodos] = React.useState<TodoItem[]>(INITIAL_TODOS);
  const [newTask, setNewTask] = React.useState("");

  const [trackIndex, setTrackIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [healthRefreshed, setHealthRefreshed] = React.useState(false);

  const [quickWifi, setQuickWifi] = React.useState(true);
  const [quickBluetooth, setQuickBluetooth] = React.useState(true);
  const [quickFocus, setQuickFocus] = React.useState(false);
  const [quickNight, setQuickNight] = React.useState(false);
  const [quickSaver, setQuickSaver] = React.useState(false);
  const [quickProject, setQuickProject] = React.useState(false);

  const [brightness, setBrightness] = React.useState(84);
  const [volume, setVolume] = React.useState(68);
  const [muted, setMuted] = React.useState(false);

  const [activeFlyout, setActiveFlyout] = React.useState<"none" | "start" | "search">("none");
  const [activeApp, setActiveApp] = React.useState("widgets");
  const [searchTerm, setSearchTerm] = React.useState("");

  const activeCity = WEATHER_CITIES.find((c) => c.id === cityId) ?? WEATHER_CITIES[0];
  const currentTrack = MEDIA_TRACKS[trackIndex] ?? MEDIA_TRACKS[0];
  const completedCount = todos.filter((t) => t.done).length;

  const quickEnabledCount = [
    quickWifi,
    quickBluetooth,
    quickFocus,
    quickNight,
    quickSaver,
    quickProject,
  ].filter(Boolean).length;

  const handleToggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      ...prev,
      {
        id: `t-${Date.now()}`,
        text: { zh: trimmed, en: trimmed },
        tag: { zh: "今日", en: "Today" },
        done: false,
      },
    ]);
    setNewTask("");
  };

  const matchingApps = PINNED_APPS.filter((app) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return app.zh.toLowerCase().includes(q) || app.en.toLowerCase().includes(q);
  });

  const quickTiles = [
    {
      id: "wifi",
      label: isZh ? "WLAN" : "Wi-Fi",
      status: quickWifi ? "Studio-5G" : isZh ? "已关闭" : "Off",
      active: quickWifi,
      icon: Wifi,
      toggle: () => setQuickWifi((v) => !v),
    },
    {
      id: "bt",
      label: isZh ? "蓝牙" : "Bluetooth",
      status: quickBluetooth ? "Buds Pro" : isZh ? "已关闭" : "Off",
      active: quickBluetooth,
      icon: Bluetooth,
      toggle: () => setQuickBluetooth((v) => !v),
    },
    {
      id: "focus",
      label: isZh ? "专注助手" : "Focus",
      status: quickFocus ? (isZh ? "仅重要通知" : "Priority") : isZh ? "已关闭" : "Off",
      active: quickFocus,
      icon: Sparkles,
      toggle: () => setQuickFocus((v) => !v),
    },
    {
      id: "night",
      label: isZh ? "夜间模式" : "Night Light",
      status: quickNight ? (isZh ? "暖色滤光" : "Warm") : isZh ? "日间色温" : "Standard",
      active: quickNight,
      icon: Moon,
      toggle: () => setQuickNight((v) => !v),
    },
    {
      id: "saver",
      label: isZh ? "节能模式" : "Energy Saver",
      status: quickSaver ? (isZh ? "续航优先" : "Active") : isZh ? "平衡" : "Balanced",
      active: quickSaver,
      icon: Zap,
      toggle: () => setQuickSaver((v) => !v),
    },
    {
      id: "project",
      label: isZh ? "双屏投影" : "Project",
      status: quickProject ? (isZh ? "扩展屏幕" : "Extended") : isZh ? "仅主屏" : "PC Only",
      active: quickProject,
      icon: Monitor,
      toggle: () => setQuickProject((v) => !v),
    },
  ];

  return (
    <div className="acr-root relative min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-8 sm:py-7">
      {/* Subtle Bloom Ribbon Wallpaper Artwork behind Acrylic Windows */}
      <svg
        viewBox="0 0 1200 760"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
        aria-hidden="true"
      >
        <path
          d="M120 560 C240 240, 620 90, 1080 180 C980 440, 720 680, 290 660 C170 654, 80 615, 120 560 Z"
          fill="var(--acr-accent-soft)"
        />
        <path
          d="M240 490 C420 260, 780 170, 1140 310 C990 520, 680 620, 380 580 C280 566, 190 540, 240 490 Z"
          fill="var(--acr-teal-soft)"
        />
        {quickNight ? <circle cx="960" cy="140" r="240" fill="var(--acr-amber-soft)" /> : null}
      </svg>

      <div className="relative z-10 mx-auto max-w-[1180px] space-y-5">
        {/* Ambient Desktop Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="acr-layer inline-flex items-center gap-3 px-3.5 py-2">
            <AcrPrismMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <div className="acr-mono text-[10px] font-semibold tracking-[0.11em] text-[var(--acr-accent-text)]">
                FLUENTDESK 11 · {activeDesktop === "studio" ? "DESKTOP 1" : "DESKTOP 2"}
              </div>
              <h1 className="acr-display text-base font-bold text-[var(--acr-ink)] sm:text-lg">
                {isZh ? "流光桌面 11 · 早安，林乔" : "FluentDesk 11 · Good Morning, Lin"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="acr-well inline-flex items-center gap-1 p-1">
              <button
                type="button"
                onClick={() => setActiveDesktop("studio")}
                className={`acr-transition cursor-pointer rounded-[6px] px-2.5 py-1 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                  activeDesktop === "studio"
                    ? "bg-[var(--acr-pane-elevated)] text-[var(--acr-accent-text)] shadow-[var(--acr-shadow-tile)]"
                    : "text-[var(--acr-ink-sub)] hover:text-[var(--acr-ink)]"
                }`}
              >
                {isZh ? "桌面 1 · 工作室" : "Desktop 1 · Studio"}
              </button>
              <button
                type="button"
                onClick={() => setActiveDesktop("focus")}
                className={`acr-transition cursor-pointer rounded-[6px] px-2.5 py-1 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                  activeDesktop === "focus"
                    ? "bg-[var(--acr-pane-elevated)] text-[var(--acr-accent-text)] shadow-[var(--acr-shadow-tile)]"
                    : "text-[var(--acr-ink-sub)] hover:text-[var(--acr-ink)]"
                }`}
              >
                {isZh ? "桌面 2 · 沉浸专注" : "Desktop 2 · Focus"}
              </button>
            </div>
            {quickNight ? (
              <AcrBadge tone="amber">
                <AcrIcon icon={Moon} size="xs" />
                {isZh ? "夜间暖光" : "NIGHT LIGHT"}
              </AcrBadge>
            ) : null}
            {quickFocus ? (
              <AcrBadge tone="teal">
                <AcrIcon icon={Sparkles} size="xs" />
                {isZh ? "专注静音" : "FOCUS ON"}
              </AcrBadge>
            ) : null}
          </div>
        </header>

        {/* Main Floating Desktop Grid: Widgets Board + Interactive Quick Settings Flyout */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left 8 Columns: Floating Acrylic Widgets & Dashboard Shell */}
          <AcrAcrylicPane
            surface="acrylic"
            accentRule
            eyebrow={isZh ? "悬浮亚克力小组件面板" : "ACRYLIC WIDGETS BOARD"}
            title={isZh ? "今日概览与桌面工作台" : "Today at a Glance"}
            actions={
              <div className="flex flex-wrap items-center gap-2">
                <AcrBadge tone="accent">
                  <AcrIcon icon={CloudSun} size="xs" />
                  {isZh ? activeCity.name.zh : activeCity.name.en} {activeCity.temp}
                </AcrBadge>
                <AcrBadge tone="teal">
                  <AcrIcon icon={CheckSquare} size="xs" />
                  {completedCount}/{todos.length}
                </AcrBadge>
              </div>
            }
            className="lg:col-span-8"
          >
            <div className="space-y-4">
              {/* Row 1: Weather + Calendar Agenda */}
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Weather Widget */}
                <div className="acr-layer flex flex-col justify-between gap-3 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)]">
                        <AcrIcon icon={CloudSun} size="sm" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-[var(--acr-ink)]">
                          {isZh ? activeCity.name.zh : activeCity.name.en}
                        </div>
                        <div className="text-[11px] text-[var(--acr-ink-muted)]">
                          {isZh ? activeCity.condition.zh : activeCity.condition.en}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {WEATHER_CITIES.map((city) => (
                        <button
                          key={city.id}
                          type="button"
                          onClick={() => setCityId(city.id)}
                          className={`acr-transition cursor-pointer rounded-[6px] px-2 py-0.5 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                            city.id === cityId
                              ? "bg-[var(--acr-accent-fill)] text-[var(--acr-on-accent)]"
                              : "bg-[var(--acr-bg-surface)] text-[var(--acr-ink-sub)] hover:text-[var(--acr-ink)]"
                          }`}
                        >
                          {isZh ? city.name.zh : city.name.en.slice(0, 3)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-end justify-between gap-3">
                    <div className="acr-display text-4xl leading-none font-bold text-[var(--acr-ink)]">
                      {activeCity.temp}
                    </div>
                    <div className="acr-mono text-right text-[11px] text-[var(--acr-ink-muted)]">
                      <div>{activeCity.highLow}</div>
                      <div>
                        {isZh ? "湿度" : "Humidity"} {activeCity.humidity}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 border-t border-[var(--acr-border-faint)] pt-2.5">
                    {activeCity.slots.map((slot) => (
                      <div key={slot.time} className="acr-well px-2 py-1.5 text-center">
                        <div className="acr-mono text-[10px] text-[var(--acr-ink-muted)]">
                          {slot.time}
                        </div>
                        <div className="acr-mono mt-0.5 text-xs font-semibold text-[var(--acr-ink)]">
                          {slot.temp}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Calendar Agenda Widget */}
                <div className="acr-layer flex flex-col justify-between gap-3 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <AcrIcon
                        icon={Calendar}
                        size="sm"
                        className="text-[var(--acr-accent-text)]"
                      />
                      <h3 className="acr-display text-sm font-bold text-[var(--acr-ink)]">
                        {isZh ? "今日日程" : "Today's Agenda"}
                      </h3>
                    </div>
                    <span className="acr-mono text-[11px] text-[var(--acr-ink-muted)]">
                      {isZh ? "周二 · 11月24日" : "Tue · Nov 24"}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {TODAY_AGENDA.map((ev) => {
                      const selected = ev.id === selectedEventId;
                      const joined = ev.id === joinedEventId;
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => setSelectedEventId(ev.id)}
                          className={`acr-transition relative flex w-full cursor-pointer items-center justify-between gap-2 rounded-[8px] border px-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                            selected
                              ? "border-[var(--acr-rim-reveal)] bg-[var(--acr-bg-active)]"
                              : "border-[var(--acr-border-faint)] bg-[var(--acr-bg-surface)] hover:border-[var(--acr-border-strong)]"
                          }`}
                        >
                          {selected ? (
                            <span
                              aria-hidden="true"
                              className="absolute top-2 bottom-2 left-0 w-[3px] rounded-r-full bg-[var(--acr-accent)]"
                            />
                          ) : null}
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold text-[var(--acr-ink)]">
                              {isZh ? ev.title.zh : ev.title.en}
                            </div>
                            <div className="mt-0.5 text-[11px] text-[var(--acr-ink-muted)]">
                              {ev.time} · {ev.duration} · {isZh ? ev.room.zh : ev.room.en}
                            </div>
                          </div>
                          {joined ? (
                            <AcrBadge tone="teal">{isZh ? "已入会" : "Joined"}</AcrBadge>
                          ) : (
                            <AcrBadge tone={ev.tone}>{ev.time}</AcrBadge>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--acr-border-faint)] pt-2">
                    <span className="text-[11px] text-[var(--acr-ink-muted)]">
                      {joinedEventId
                        ? isZh
                          ? "会议语音通道已就绪"
                          : "Meeting audio connected"
                        : isZh
                          ? "下一场将于 18 分钟后开始"
                          : "Next session starts in 18 min"}
                    </span>
                    <AcrButton
                      size="sm"
                      variant={joinedEventId === selectedEventId ? "acrylic" : "accent"}
                      onClick={() =>
                        setJoinedEventId((prev) =>
                          prev === selectedEventId ? null : selectedEventId
                        )
                      }
                    >
                      {joinedEventId === selectedEventId
                        ? isZh
                          ? "离开频道"
                          : "Leave"
                        : isZh
                          ? "快速入会"
                          : "Join Now"}
                    </AcrButton>
                  </div>
                </div>
              </div>

              {/* Row 2: Interactive To-Do Checklist + Media Player & System Health */}
              <div className="grid gap-4 sm:grid-cols-12">
                {/* To-Do Checklist */}
                <div className="acr-layer flex flex-col justify-between gap-3 p-4 sm:col-span-7">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <AcrIcon
                        icon={CheckSquare}
                        size="sm"
                        className="text-[var(--acr-teal-text)]"
                      />
                      <h3 className="acr-display text-sm font-bold text-[var(--acr-ink)]">
                        {isZh ? "今日待办清单" : "My Day Checklist"}
                      </h3>
                    </div>
                    <span className="acr-mono text-[11px] font-semibold text-[var(--acr-teal-text)]">
                      {completedCount} / {todos.length} {isZh ? "已完成" : "done"}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {todos.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleToggleTodo(item.id)}
                        className="acr-well acr-transition flex w-full cursor-pointer items-center justify-between gap-2.5 px-3 py-2 text-left hover:border-[var(--acr-border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)]"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border ${
                              item.done
                                ? "border-transparent bg-[var(--acr-accent-fill)] text-[var(--acr-on-accent)]"
                                : "border-[var(--acr-border-strong)] bg-[var(--acr-bg-card)]"
                            }`}
                          >
                            {item.done ? <AcrIcon icon={Check} size="xs" /> : null}
                          </span>
                          <span
                            className={`truncate text-xs ${
                              item.done
                                ? "text-[var(--acr-ink-muted)] line-through"
                                : "font-medium text-[var(--acr-ink)]"
                            }`}
                          >
                            {isZh ? item.text.zh : item.text.en}
                          </span>
                        </span>
                        <AcrBadge tone={item.done ? "teal" : "neutral"}>
                          {isZh ? item.tag.zh : item.tag.en}
                        </AcrBadge>
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleAddTodo} className="flex items-center gap-2 pt-1">
                    <div className="min-w-0 flex-1">
                      <AcrInput
                        aria-label={isZh ? "新增待办事项" : "Add a new task"}
                        placeholder={isZh ? "添加一条新待办…" : "Add a new desktop task…"}
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                      />
                    </div>
                    <AcrButton type="submit" size="sm" variant="accent" disabled={!newTask.trim()}>
                      <AcrIcon icon={Plus} size="xs" />
                      {isZh ? "添加" : "Add"}
                    </AcrButton>
                  </form>
                </div>

                {/* Right Mini Stack: Media Player + System Health */}
                <div className="flex flex-col gap-4 sm:col-span-5">
                  {/* Media Now Playing */}
                  <div className="acr-layer space-y-3 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[var(--acr-accent-fill)] text-[var(--acr-on-accent)]">
                          <AcrIcon icon={Music} size="sm" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-[var(--acr-ink)]">
                            {currentTrack.title}
                          </div>
                          <div className="truncate text-[11px] text-[var(--acr-ink-muted)]">
                            {currentTrack.artist}
                          </div>
                        </div>
                      </div>
                      <span className="acr-mono text-[10.5px] text-[var(--acr-ink-muted)]">
                        {currentTrack.duration}
                      </span>
                    </div>

                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--acr-bg-deep)]">
                      <div
                        style={{ width: `${currentTrack.progress}%` }}
                        className="h-full rounded-full bg-[var(--acr-accent-fill)]"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[var(--acr-ink-muted)]">
                        {isPlaying
                          ? isZh
                            ? "正在播放"
                            : "Now Playing"
                          : isZh
                            ? "已暂停"
                            : "Paused"}
                      </span>
                      <div className="flex items-center gap-1">
                        <AcrButton
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            setTrackIndex(
                              (prev) => (prev - 1 + MEDIA_TRACKS.length) % MEDIA_TRACKS.length
                            )
                          }
                          className="px-2"
                        >
                          <AcrIcon icon={SkipBack} size="xs" />
                        </AcrButton>
                        <AcrButton
                          size="sm"
                          variant="accent"
                          onClick={() => setIsPlaying((prev) => !prev)}
                          className="px-2.5"
                        >
                          <AcrIcon icon={isPlaying ? Pause : Play} size="xs" />
                        </AcrButton>
                        <AcrButton
                          size="sm"
                          variant="ghost"
                          onClick={() => setTrackIndex((prev) => (prev + 1) % MEDIA_TRACKS.length)}
                          className="px-2"
                        >
                          <AcrIcon icon={SkipForward} size="xs" />
                        </AcrButton>
                      </div>
                    </div>
                  </div>

                  {/* System Health Tile */}
                  <div className="acr-layer space-y-2.5 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--acr-ink)]">
                        <AcrIcon icon={Cpu} size="xs" className="text-[var(--acr-accent-text)]" />
                        <span>{isZh ? "系统与云同步" : "System Health"}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setHealthRefreshed((prev) => !prev)}
                        className="acr-transition inline-flex cursor-pointer items-center gap-1 rounded-[6px] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--acr-accent-text)] hover:bg-[var(--acr-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)]"
                      >
                        <AcrIcon icon={RefreshCw} size="xs" />
                        {healthRefreshed ? (isZh ? "已刷新" : "Synced") : isZh ? "刷新" : "Sync"}
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[var(--acr-ink-sub)]">CPU</span>
                        <span className="acr-mono font-semibold text-[var(--acr-ink)]">
                          {healthRefreshed ? "15%" : "18%"}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[var(--acr-bg-deep)]">
                        <div
                          className={`h-full rounded-full bg-[var(--acr-accent-fill)] ${
                            healthRefreshed ? "w-[15%]" : "w-[18%]"
                          }`}
                        />
                      </div>

                      <div className="flex items-center justify-between text-[11px]">
                        <span className="inline-flex items-center gap-1 text-[var(--acr-ink-sub)]">
                          <AcrIcon icon={HardDrive} size="xs" />
                          {isZh ? "内存占用" : "Memory"}
                        </span>
                        <span className="acr-mono font-semibold text-[var(--acr-ink)]">
                          9.4 / 32 GB
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[var(--acr-bg-deep)]">
                        <div className="h-full w-[30%] rounded-full bg-[var(--acr-teal-fill)]" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-0.5 text-[11px] text-[var(--acr-teal-text)]">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <AcrIcon icon={Cloud} size="xs" />
                        {isZh ? "云盘已同步 · 142 GB" : "Cloud Vault Synced · 142 GB"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AcrAcrylicPane>

          {/* Right 4 Columns: Interactive Acrylic Quick Settings Flyout */}
          <AcrAcrylicPane
            surface="acrylic"
            eyebrow={isZh ? "瞬态控制中心" : "ACTION CENTER"}
            title={isZh ? "快捷设置面板" : "Quick Settings"}
            actions={
              <AcrBadge tone="accent">
                {quickEnabledCount}/6 {isZh ? "开启" : "ON"}
              </AcrBadge>
            }
            className="flex flex-col justify-between lg:col-span-4"
          >
            <div className="space-y-5">
              {/* 3x2 Reveal Highlight Toggle Grid */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2">
                {quickTiles.map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    aria-pressed={tile.active}
                    onClick={tile.toggle}
                    className={`acr-reveal acr-transition flex cursor-pointer flex-col items-start justify-between gap-2 rounded-[10px] border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                      tile.active
                        ? "border-transparent bg-[var(--acr-accent-fill)] text-[var(--acr-on-accent)] shadow-[var(--acr-shadow-tile)]"
                        : "border-[var(--acr-border)] bg-[var(--acr-pane-elevated)] text-[var(--acr-ink)] hover:bg-[var(--acr-bg-surface)]"
                    }`}
                  >
                    <AcrIcon icon={tile.icon} size="sm" />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">{tile.label}</div>
                      <div
                        className={`truncate text-[10.5px] ${
                          tile.active
                            ? "text-[var(--acr-on-accent)]"
                            : "text-[var(--acr-ink-muted)]"
                        }`}
                      >
                        {tile.status}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Brightness & Volume Sliders */}
              <div className="space-y-3">
                <div className="acr-well space-y-2 p-3">
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="fluent-brightness"
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--acr-ink)]"
                    >
                      <AcrIcon icon={Sun} size="sm" className="text-[var(--acr-accent-text)]" />
                      {isZh ? "屏幕亮度" : "Brightness"}
                    </label>
                    <span className="acr-mono font-semibold text-[var(--acr-accent-text)]">
                      {brightness}%
                    </span>
                  </div>
                  <input
                    id="fluent-brightness"
                    type="range"
                    min={25}
                    max={100}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-full cursor-pointer accent-[var(--acr-accent)]"
                  />
                </div>

                <div className="acr-well space-y-2 p-3">
                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => setMuted((prev) => !prev)}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[var(--acr-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)]"
                    >
                      <AcrIcon
                        icon={muted || volume === 0 ? VolumeX : Volume2}
                        size="sm"
                        className="text-[var(--acr-accent-text)]"
                      />
                      <span>{isZh ? "系统音量" : "Volume"}</span>
                    </button>
                    <span className="acr-mono font-semibold text-[var(--acr-accent-text)]">
                      {muted ? (isZh ? "静音" : "Muted") : `${volume}%`}
                    </span>
                  </div>
                  <input
                    aria-label={isZh ? "调节系统音量" : "Adjust system volume"}
                    type="range"
                    min={0}
                    max={100}
                    value={muted ? 0 : volume}
                    onChange={(e) => {
                      setMuted(false);
                      setVolume(Number(e.target.value));
                    }}
                    className="w-full cursor-pointer accent-[var(--acr-accent)]"
                  />
                </div>
              </div>

              {/* Battery & Settings Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--acr-border-faint)] pt-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--acr-ink-sub)]">
                  <AcrIcon
                    icon={BatteryCharging}
                    size="sm"
                    className="text-[var(--acr-teal-text)]"
                  />
                  <span className="acr-mono">86%</span>
                  <span className="text-[11px] font-normal text-[var(--acr-ink-muted)]">
                    · {isZh ? "剩余 6 小时 20 分" : "6h 20m left"}
                  </span>
                </div>
                <AcrButton
                  size="sm"
                  variant="acrylic"
                  onClick={() => setActiveFlyout((prev) => (prev === "start" ? "none" : "start"))}
                >
                  <AcrIcon icon={Sliders} size="xs" />
                  {isZh ? "全部应用" : "All Apps"}
                </AcrButton>
              </div>
            </div>
          </AcrAcrylicPane>
        </div>

        {/* Optional Floating Acrylic Start Menu or Instant Search Flyout */}
        {activeFlyout === "start" ? (
          <AcrAcrylicPane
            surface="acrylic"
            eyebrow={isZh ? "开始菜单" : "START MENU"}
            title={isZh ? "已固定应用与最近文档" : "Pinned Apps & Recommended"}
            actions={
              <AcrButton size="sm" variant="ghost" onClick={() => setActiveFlyout("none")}>
                {isZh ? "收起" : "Close"}
              </AcrButton>
            }
          >
            <div className="grid gap-4 md:grid-cols-12">
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 md:col-span-8">
                {PINNED_APPS.map((app) => (
                  <AcrRevealTile
                    key={app.id}
                    active={activeApp === app.id}
                    onClick={() => setActiveApp(app.id)}
                    className="flex flex-col items-center gap-2 p-3 text-center"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)]">
                      <AcrIcon icon={app.icon} size="md" />
                    </span>
                    <span className="truncate text-xs font-semibold text-[var(--acr-ink)]">
                      {isZh ? app.zh : app.en}
                    </span>
                  </AcrRevealTile>
                ))}
              </div>
              <div className="acr-well space-y-2 p-3 md:col-span-4">
                <div className="text-[11px] font-semibold text-[var(--acr-ink-muted)]">
                  {isZh ? "最近打开" : "Recommended"}
                </div>
                {[
                  { name: "Q4 Product Keynote.pptx", meta: isZh ? "12 分钟前" : "12m ago" },
                  { name: "Architecture Proposal v3.docx", meta: isZh ? "2 小时前" : "2h ago" },
                  { name: "Kyoto Autumn Gallery", meta: isZh ? "昨天" : "Yesterday" },
                ].map((doc) => (
                  <div
                    key={doc.name}
                    className="flex items-center justify-between gap-2 rounded-[6px] bg-[var(--acr-bg-surface)] px-2.5 py-1.5 text-xs"
                  >
                    <span className="truncate font-medium text-[var(--acr-ink)]">{doc.name}</span>
                    <span className="acr-mono shrink-0 text-[10px] text-[var(--acr-ink-muted)]">
                      {doc.meta}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </AcrAcrylicPane>
        ) : null}

        {activeFlyout === "search" ? (
          <AcrAcrylicPane
            surface="acrylic"
            eyebrow={isZh ? "桌面即时搜索" : "DESKTOP SEARCH"}
            title={isZh ? "快速启动应用与文档" : "Search Apps & Files"}
            actions={
              <AcrButton size="sm" variant="ghost" onClick={() => setActiveFlyout("none")}>
                {isZh ? "收起" : "Close"}
              </AcrButton>
            }
          >
            <div className="space-y-3">
              <AcrInput
                placeholder={
                  isZh
                    ? "输入应用名称，例如 专注 / 文件…"
                    : "Type an app name, e.g. Focus or Files…"
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="flex flex-wrap gap-2">
                {matchingApps.map((app) => (
                  <AcrButton
                    key={app.id}
                    size="sm"
                    variant={activeApp === app.id ? "accent" : "acrylic"}
                    onClick={() => {
                      setActiveApp(app.id);
                      setActiveFlyout("none");
                    }}
                  >
                    <AcrIcon icon={app.icon} size="xs" />
                    {isZh ? app.zh : app.en}
                  </AcrButton>
                ))}
              </div>
            </div>
          </AcrAcrylicPane>
        ) : null}

        {/* Centered Floating Translucent Taskbar Dock */}
        <footer className="flex justify-center pt-1">
          <div className="acr-taskbar flex w-full max-w-[920px] flex-wrap items-center justify-between gap-3 px-3.5 py-2">
            {/* Left Weather Trigger */}
            <button
              type="button"
              onClick={() => {
                setActiveApp("widgets");
                setActiveFlyout("none");
              }}
              className="acr-transition hidden cursor-pointer items-center gap-2 rounded-[8px] px-2.5 py-1.5 text-left hover:bg-[var(--acr-nav-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] sm:inline-flex"
            >
              <AcrIcon icon={CloudSun} size="sm" className="text-[var(--acr-accent-text)]" />
              <div className="leading-tight">
                <div className="acr-mono text-xs font-bold text-[var(--acr-ink)]">
                  {activeCity.temp}
                </div>
                <div className="text-[10px] text-[var(--acr-ink-muted)]">
                  {isZh ? activeCity.condition.zh : activeCity.condition.en}
                </div>
              </div>
            </button>

            {/* Centered Pinned Dock Icons */}
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <button
                type="button"
                aria-label={isZh ? "开始菜单" : "Start Menu"}
                aria-expanded={activeFlyout === "start"}
                onClick={() => setActiveFlyout((prev) => (prev === "start" ? "none" : "start"))}
                className={`acr-transition relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                  activeFlyout === "start"
                    ? "bg-[var(--acr-nav-active)] shadow-[var(--acr-shadow-tile)]"
                    : "hover:bg-[var(--acr-nav-hover)]"
                }`}
              >
                <AcrPrismMark className="h-6 w-6" />
                {activeFlyout === "start" ? (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 h-[3px] w-4 rounded-full bg-[var(--acr-accent)]"
                  />
                ) : null}
              </button>

              <button
                type="button"
                aria-label={isZh ? "搜索" : "Search"}
                aria-expanded={activeFlyout === "search"}
                onClick={() => setActiveFlyout((prev) => (prev === "search" ? "none" : "search"))}
                className={`acr-transition relative flex h-10 cursor-pointer items-center gap-2 rounded-[8px] border border-[var(--acr-border)] px-3 text-xs font-medium text-[var(--acr-ink-sub)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                  activeFlyout === "search"
                    ? "bg-[var(--acr-nav-active)] text-[var(--acr-ink)]"
                    : "bg-[var(--acr-bg-surface)] hover:text-[var(--acr-ink)]"
                }`}
              >
                <AcrIcon icon={Search} size="xs" />
                <span>{isZh ? "搜索" : "Search"}</span>
              </button>

              {[
                { id: "widgets", label: isZh ? "小组件" : "Widgets", icon: LayoutGrid },
                { id: "explorer", label: isZh ? "资源管理器" : "Files", icon: Folder },
                { id: "focus", label: isZh ? "专注时钟" : "Focus", icon: Clock },
                { id: "settings", label: isZh ? "设置" : "Settings", icon: Settings },
              ].map((dockItem) => {
                const isRunning = activeApp === dockItem.id;
                return (
                  <button
                    key={dockItem.id}
                    type="button"
                    aria-label={dockItem.label}
                    onClick={() => {
                      setActiveApp(dockItem.id);
                      setActiveFlyout("none");
                    }}
                    className={`acr-transition relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                      isRunning
                        ? "bg-[var(--acr-nav-active)] text-[var(--acr-accent-text)] shadow-[var(--acr-shadow-tile)]"
                        : "text-[var(--acr-ink-sub)] hover:bg-[var(--acr-nav-hover)] hover:text-[var(--acr-ink)]"
                    }`}
                  >
                    <AcrIcon icon={dockItem.icon} size="md" />
                    {isRunning ? (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 h-[3px] w-4 rounded-full bg-[var(--acr-accent)]"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Right System Tray */}
            <div className="flex items-center gap-2.5">
              <div className="acr-well flex items-center gap-2 px-2.5 py-1.5 text-[var(--acr-ink-sub)]">
                <AcrIcon
                  icon={Wifi}
                  size="xs"
                  className={quickWifi ? "text-[var(--acr-accent-text)]" : "opacity-45"}
                />
                <AcrIcon
                  icon={muted || volume === 0 ? VolumeX : Volume2}
                  size="xs"
                  className={!muted && volume > 0 ? "text-[var(--acr-ink)]" : "opacity-45"}
                />
                <AcrIcon icon={BatteryCharging} size="xs" className="text-[var(--acr-teal-text)]" />
              </div>
              <div className="acr-mono text-right leading-tight">
                <div className="text-xs font-bold text-[var(--acr-ink)]">10:42</div>
                <div className="text-[10px] text-[var(--acr-ink-muted)]">2026/11/24</div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
