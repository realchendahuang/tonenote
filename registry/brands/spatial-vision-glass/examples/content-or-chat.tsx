import {
  Compass,
  Headphones,
  MessageSquare,
  Pause,
  Play,
  Send,
  Sparkles,
  Volume2,
  Wind,
} from "lucide-react";
import * as React from "react";
import {
  VsnBadge,
  VsnButton,
  VsnGazeCard,
  VsnGlassWindow,
  VsnIcon,
  VsnInput,
  VsnOrnamentBar,
  VsnToggle,
  type VsnLocale,
  type VsnOrnamentItem,
} from "../primitives";

interface PavilionScene {
  id: string;
  elevation: string;
  acoustics: string;
  title: { zh: string; en: string };
  caption: { zh: string; en: string };
  soundtrack: { zh: string; en: string };
}

const PAVILIONS: PavilionScene[] = [
  {
    id: "nordic",
    elevation: "240 m · 14°C",
    acoustics: "RT60 · 1.4s",
    title: { zh: "北欧极简玻璃展馆", en: "Nordic Glass Pavilion" },
    caption: {
      zh: "柔和散射天光穿透高透磨砂墙体，空间声场保留温润木质混响。",
      en: "Diffused northern skylight passes through neutral frosted partitions with warm timber reverberation.",
    },
    soundtrack: { zh: "微风松林 · 空间双耳流", en: "Pine Wind · Spatial Binaural" },
  },
  {
    id: "kyoto",
    elevation: "110 m · 19°C",
    acoustics: "RT60 · 0.9s",
    title: { zh: "京都青苔雨檐庭院", en: "Kyoto Moss Courtyard" },
    caption: {
      zh: "细雨顺屋檐滑落的微声定位于左右耳廓，视窗边缘仅呈静谧 1px 水雾高光。",
      en: "Gentle rain traces along overhanging eaves while 1px mist-bright edges frame spatial notes.",
    },
    soundtrack: { zh: "檐下细雨 · 360° 环绕", en: "Eaves Rain · 360° Surround" },
  },
  {
    id: "alpine",
    elevation: "2,480 m · 4°C",
    acoustics: "RT60 · 2.1s",
    title: { zh: "阿尔卑斯观星穹顶", en: "Alpine Observatory Dome" },
    caption: {
      zh: "黑曜石夜空环境下主视窗自动降噪至烟熏磨砂玻璃，保护暗适应视觉。",
      en: "Automatically shifts to smoked obsidian glass under high-altitude night skies to preserve dark adaptation.",
    },
    soundtrack: { zh: "高空静谧 · 低频脉动", en: "High-Altitude Calm · Sub-Pulse" },
  },
];

interface SpatialNote {
  id: string;
  author: string;
  time: string;
  text: { zh: string; en: string };
}

const INITIAL_NOTES: SpatialNote[] = [
  {
    id: "n1",
    author: "Lin Chen",
    time: "14:22",
    text: {
      zh: "把北欧展馆主视窗视距设在 1.85m，顶部 1px 镜面棱边在浅雾模式下非常通透。",
      en: "Pinned Nordic Pavilion at 1.85 m — the 1px top-left specular rim reads effortlessly in daylight mist.",
    },
  },
  {
    id: "n2",
    author: "Sora Sato",
    time: "14:28",
    text: {
      zh: "已同步空间声景参数，建议保持底部悬浮胶囊条独立于内容窗外。",
      en: "Synced spatial audio reflections; keeping the playback capsule detached beneath the window feels super calm.",
    },
  },
];

export default function SpatialVisionGlassContent({ locale = "zh" }: { locale?: VsnLocale }) {
  const isZh = locale === "zh";
  const [pavilionId, setPavilionId] = React.useState("nordic");
  const [playing, setPlaying] = React.useState(true);
  const [headTrack, setHeadTrack] = React.useState(true);
  const [notes, setNotes] = React.useState<SpatialNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");

  const pavilion = PAVILIONS.find((p) => p.id === pavilionId) ?? PAVILIONS[0];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `n-${prev.length + 1}`,
        author: isZh ? "当前视察员" : "You",
        time: "14:35",
        text: { zh: trimmed, en: trimmed },
      },
    ]);
    setDraft("");
  };

  const ornamentItems: VsnOrnamentItem[] = [
    { id: "nordic", label: isZh ? "北欧展馆" : "Nordic", icon: Compass },
    { id: "kyoto", label: isZh ? "京都庭院" : "Kyoto", icon: Wind },
    { id: "alpine", label: isZh ? "观星穹顶" : "Alpine", icon: Sparkles },
  ];

  return (
    <div className="vsn-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1140px] space-y-6">
        <VsnGlassWindow
          showGrabber
          grabberLabel={isZh ? "展厅视窗悬浮抓手" : "Pavilion window grabber"}
          className="p-5 sm:p-7"
        >
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Pavilion Stage & Spatial Audio Console */}
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <VsnBadge tone="accent">{pavilion.elevation}</VsnBadge>
                <VsnBadge tone="jade">{pavilion.acoustics}</VsnBadge>
              </div>

              <div>
                <h1 className="vsn-display text-2xl font-semibold text-[var(--vsn-ink)] sm:text-3xl">
                  {isZh ? pavilion.title.zh : pavilion.title.en}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-[var(--vsn-ink-sub)]">
                  {isZh ? pavilion.caption.zh : pavilion.caption.en}
                </p>
              </div>

              {/* Frosted Spatial Audio Deck Platter */}
              <div className="vsn-glass-platter space-y-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="vsn-glass-recessed inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--vsn-accent-text)]">
                      <VsnIcon icon={Headphones} size="md" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[var(--vsn-ink)]">
                        {isZh ? pavilion.soundtrack.zh : pavilion.soundtrack.en}
                      </div>
                      <div className="vsn-mono text-[11px] text-[var(--vsn-ink-muted)]">
                        {playing
                          ? isZh
                            ? "48kHz 空间声景播放中"
                            : "STREAMING · 48KHZ SPATIAL"
                          : isZh
                            ? "声景已暂停"
                            : "PAUSED"}
                      </div>
                    </div>
                  </div>
                  <VsnButton
                    size="sm"
                    variant={playing ? "neutral" : "accent"}
                    onClick={() => setPlaying((p) => !p)}
                  >
                    <VsnIcon icon={playing ? Pause : Play} size="xs" />
                    {playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}
                  </VsnButton>
                </div>

                <div className="border-t border-[var(--vsn-rim-edge)] pt-2">
                  <VsnToggle
                    checked={headTrack}
                    onChange={setHeadTrack}
                    label={isZh ? "头部姿态空间音频锁定" : "Dynamic Head-Tracked Spatial Audio"}
                    description={
                      isZh
                        ? "转动视角时声源保持锚定在建筑展厅物理坐标。"
                        : "Keeps ambient sound sources anchored to room coordinates as you turn."
                    }
                  />
                </div>
              </div>

              {/* Pavilion Quick Selector Cards */}
              <div className="grid gap-2.5 sm:grid-cols-3">
                {PAVILIONS.map((item) => (
                  <VsnGazeCard
                    key={item.id}
                    active={item.id === pavilionId}
                    onClick={() => setPavilionId(item.id)}
                    className="p-3.5"
                  >
                    <div className="vsn-mono text-[10px] text-[var(--vsn-ink-muted)]">
                      {item.acoustics}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[var(--vsn-ink)]">
                      {isZh ? item.title.zh : item.title.en}
                    </div>
                  </VsnGazeCard>
                ))}
              </div>
            </div>

            {/* Right Collaborative Spatial Notes Stream */}
            <div className="min-w-0 lg:col-span-5">
              <div className="vsn-glass-platter flex h-full flex-col justify-between gap-4 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--vsn-ink)]">
                    <VsnIcon
                      icon={MessageSquare}
                      size="sm"
                      className="text-[var(--vsn-accent-text)]"
                    />
                    {isZh ? "空间评审批注流" : "Spatial Review Notes"}
                  </span>
                  <VsnBadge tone="neutral">{`${notes.length}`}</VsnBadge>
                </div>

                <div className="space-y-3">
                  {notes.map((note) => (
                    <div key={note.id} className="vsn-glass-recessed space-y-1 p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--vsn-ink)]">
                          {note.author}
                        </span>
                        <span className="vsn-mono text-[10px] text-[var(--vsn-ink-muted)]">
                          {note.time}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--vsn-ink-sub)]">
                        {isZh ? note.text.zh : note.text.en}
                      </p>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleAddNote}
                  className="space-y-2.5 border-t border-[var(--vsn-rim-edge)] pt-3"
                >
                  <VsnInput
                    label={isZh ? "添加空间批注" : "Add a spatial note"}
                    placeholder={
                      isZh
                        ? "记录光照、视距或声学建议..."
                        : "Record lighting, depth, or acoustic note..."
                    }
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                  <VsnButton type="submit" size="sm" variant="neutral" className="w-full">
                    <VsnIcon icon={Send} size="xs" />
                    {isZh ? "发布至当前场域" : "Pin Note to Pavilion"}
                  </VsnButton>
                </form>
              </div>
            </div>
          </div>
        </VsnGlassWindow>

        {/* Detached Floating Bottom Pill Pavilion Ornament Bar */}
        <div className="space-y-2">
          <VsnOrnamentBar
            items={ornamentItems}
            activeId={pavilionId}
            onSelect={setPavilionId}
            ariaLabel={isZh ? "空间场域悬浮切换栏" : "Spatial pavilion floating ornament switcher"}
          />
          <div className="vsn-mono flex items-center justify-center gap-1.5 text-[11px] text-[var(--vsn-ink-muted)]">
            <VsnIcon icon={Volume2} size="xs" />
            <span>
              {headTrack
                ? isZh
                  ? "头部追踪声场已开启 · 悬浮胶囊随时切换展馆"
                  : "Head-tracked spatial acoustics active · Switch pavilions from floating pill"
                : isZh
                  ? "固定立体声模式"
                  : "Fixed stereo mode"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
