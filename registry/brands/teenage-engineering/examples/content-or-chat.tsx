import { BookOpen, Disc3, Search, Send, Sliders } from "lucide-react";
import * as React from "react";
import {
  KlangverkMark,
  TgeBadge,
  TgeButton,
  TgeInput,
  TgeOledScreen,
  TgePanel,
  type TgeTone,
} from "../primitives";

type EngineFilter = "ALL" | "FM" | "PULSE" | "DRUM" | "TAPE";

interface PatchEntry {
  id: string;
  code: string;
  nameZh: string;
  nameEn: string;
  engine: Exclude<EngineFilter, "ALL">;
  tone: TgeTone;
  bpm: string;
  coords: [number, number, number, number];
  harmonics: number[];
  noteZh: string;
  noteEn: string;
}

const PATCHES: PatchEntry[] = [
  {
    id: "nordic-bell",
    code: "P-014",
    nameZh: "北欧金属钟声",
    nameEn: "Nordic Glass Bell",
    engine: "FM",
    tone: "cobalt",
    bpm: "112.0 BPM",
    coords: [72, 64, 28, 45],
    harmonics: [86, 48, 72, 34, 62, 22, 44, 18],
    noteZh: "双算子非整数比 FM 调制，配轻度磁带过载与 1/8 附点延迟，适合极简主旋律。",
    noteEn:
      "Inharmonic 2-operator FM chime paired with gentle tape drive and dotted-eighth shimmer.",
  },
  {
    id: "stockholm-sub",
    code: "P-027",
    nameZh: "方波亚低音脉动",
    nameEn: "Stockholm Sub Pulse",
    engine: "PULSE",
    tone: "signal",
    bpm: "124.0 BPM",
    coords: [42, 82, 58, 20],
    harmonics: [95, 78, 52, 30, 18, 12, 8, 6],
    noteZh: "脉宽 35% 窄方波低音，ENC-A 截止控制在 420 Hz，在便携扬声器上依然紧实。",
    noteEn:
      "35% duty-cycle sub-bass locked at 420 Hz cutoff for tight translation on compact monitors.",
  },
  {
    id: "subway-perc",
    code: "P-041",
    nameZh: "地铁闸机采样套鼓",
    nameEn: "Metro Turnstile Kit",
    engine: "DRUM",
    tone: "ochre",
    bpm: "130.0 BPM",
    coords: [88, 30, 74, 68],
    harmonics: [64, 90, 58, 84, 70, 62, 76, 48],
    noteZh: "外景电容麦现场录制金属机械撞击，经 12 位降采样与 Punch-In 瞬态整形切片。",
    noteEn: "Field condenser capture of mechanical transit clicks chopped across 12 velocity pads.",
  },
  {
    id: "harbor-loop",
    code: "P-058",
    nameZh: "港口磁带风声循环",
    nameEn: "Harbor Tape Drone",
    engine: "TAPE",
    tone: "mint",
    bpm: "92.0 BPM",
    coords: [54, 48, 66, 84],
    harmonics: [46, 56, 68, 74, 62, 54, 40, 32],
    noteZh: "半速 4 轨反向磁带叠加，配合薄荷通道 LFO 缓慢摆动立体声声场宽度。",
    noteEn:
      "Half-speed reversed 4-track tape loop modulated slowly across stereo field via Mint LFO.",
  },
];

export default function TeenageEngineeringContent({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [filter, setFilter] = React.useState<EngineFilter>("ALL");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(PATCHES[0].id);
  const [draftNote, setDraftNote] = React.useState("");
  const [notes, setNotes] = React.useState<Array<{ time: string; text: string }>>([
    {
      time: "14:20",
      text: isZh
        ? "已校准 ENC-A 滤波包络，32-bit 磁带导出电平峰值 -1.2 dBFS。"
        : "Calibrated ENC-A filter envelope; 32-bit tape bounce peaks cleanly at -1.2 dBFS.",
    },
    {
      time: "14:42",
      text: isZh
        ? "在 KV-133 第 3 组导入 12 枚现场金属打击切片并锁定 56% Swing。"
        : "Loaded 12 field metallic slices into KV-133 Bank C with 56% swing lock.",
    },
  ]);

  const filtered = PATCHES.filter((p) => {
    const matchEngine = filter === "ALL" || p.engine === filter;
    const q = query.trim().toLowerCase();
    const matchText =
      !q ||
      p.code.toLowerCase().includes(q) ||
      p.nameZh.toLowerCase().includes(q) ||
      p.nameEn.toLowerCase().includes(q);
    return matchEngine && matchText;
  });

  const activePatch = filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? PATCHES[0];

  const appendNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftNote.trim();
    if (!trimmed) return;
    setNotes((prev) => [{ time: "15:05", text: trimmed }, ...prev]);
    setDraftNote("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tge-bg)",
        color: "var(--tge-ink)",
        fontFamily: "var(--tge-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--tge-surface)",
          borderColor: "var(--tge-hairline)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <KlangverkMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="tge-silk text-[var(--tge-ink-muted)]">
                FIELD MANUAL · PATCH ARCHIVE
              </div>
              <h1
                style={{ fontFamily: "var(--tge-font-display)" }}
                className="truncate text-base font-bold text-[var(--tge-ink)] sm:text-lg"
              >
                {isZh ? "合成音色档案与外景采样工程笔记" : "Synth Patch Archive & Field Notes"}
              </h1>
            </div>
          </div>
          <TgeBadge tone="cobalt" mono>
            {PATCHES.length} PRESETS · SYSEX
          </TgeBadge>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Column: Searchable Patch Bank */}
          <TgePanel
            className="lg:col-span-5"
            silkLabel="BANK A–D · ENGINE FILTER"
            header={
              <span className="inline-flex items-center gap-2">
                <Disc3 size={14} style={{ color: "var(--tge-primary-ink)" }} />
                <span>{isZh ? "音色库索引" : "Patch Bank Index"}</span>
              </span>
            }
          >
            <div className="space-y-3">
              <div className="relative">
                <TgeInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    isZh ? "检索编号或音色名 (如 P-014)..." : "Search code or patch name..."
                  }
                  aria-label={isZh ? "检索音色" : "Search patches"}
                />
                <Search
                  size={14}
                  className="pointer-events-none absolute top-2.5 right-3 text-[var(--tge-ink-muted)]"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(["ALL", "FM", "PULSE", "DRUM", "TAPE"] as EngineFilter[]).map((tag) => {
                  const active = filter === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setFilter(tag)}
                      style={{
                        backgroundColor: active ? "var(--tge-primary)" : "var(--tge-recessed)",
                        color: active ? "var(--tge-on-primary)" : "var(--tge-ink-secondary)",
                        borderColor: active ? "var(--tge-primary)" : "var(--tge-line)",
                        borderRadius: "var(--tge-radius-xs)",
                        fontFamily: "var(--tge-font-mono)",
                      }}
                      className="tge-ctrl tge-focus cursor-pointer border px-2.5 py-1 text-[11px] font-semibold"
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              {filtered.length === 0 ? (
                <div
                  style={{
                    backgroundColor: "var(--tge-recessed)",
                    borderColor: "var(--tge-hairline)",
                    borderRadius: "var(--tge-radius-sm)",
                  }}
                  className="space-y-2 border p-4 text-center"
                >
                  <p className="text-xs text-[var(--tge-ink-secondary)]">
                    {isZh ? "当前筛选条件无匹配音色。" : "No patches match the active filter."}
                  </p>
                  <TgeButton
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setFilter("ALL");
                      setQuery("");
                    }}
                  >
                    {isZh ? "重置筛选" : "Reset Filter"}
                  </TgeButton>
                </div>
              ) : (
                <div className="space-y-2">
                  {filtered.map((patch) => {
                    const active = patch.id === activePatch.id;
                    return (
                      <button
                        key={patch.id}
                        type="button"
                        onClick={() => setSelectedId(patch.id)}
                        style={{
                          backgroundColor: active
                            ? "var(--tge-primary-soft)"
                            : "var(--tge-elevated)",
                          borderColor: active ? "var(--tge-primary-border)" : "var(--tge-hairline)",
                          borderRadius: "var(--tge-radius-sm)",
                        }}
                        className="tge-ctrl tge-focus flex w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2.5 text-left"
                      >
                        <div className="min-w-0">
                          <div
                            style={{ fontFamily: "var(--tge-font-mono)" }}
                            className="text-[10px] font-semibold text-[var(--tge-ink-muted)]"
                          >
                            {patch.code} · {patch.bpm}
                          </div>
                          <div
                            style={{
                              color: active ? "var(--tge-primary-ink)" : "var(--tge-ink)",
                            }}
                            className="truncate text-xs font-semibold sm:text-sm"
                          >
                            {isZh ? patch.nameZh : patch.nameEn}
                          </div>
                        </div>
                        <TgeBadge tone={patch.tone} mono>
                          {patch.engine}
                        </TgeBadge>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </TgePanel>

          {/* Right Column: OLED Harmonic Spectrum + Quad Coordinates + Field Log */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <TgePanel
              silkLabel={`INSPECTOR · ${activePatch.code}`}
              header={
                <span className="inline-flex items-center gap-2">
                  <Sliders size={14} style={{ color: "var(--tge-cobalt-ink)" }} />
                  <span>{isZh ? activePatch.nameZh : activePatch.nameEn}</span>
                </span>
              }
              extra={
                <TgeBadge tone={activePatch.tone} mono>
                  {activePatch.engine} · {activePatch.bpm}
                </TgeBadge>
              }
            >
              <div className="space-y-4">
                <TgeOledScreen
                  leftLabel={`HARMONIC SPECTRUM · ${activePatch.code}`}
                  rightLabel="8-BAND FFT"
                >
                  <div className="grid h-24 grid-cols-8 items-end gap-2 pt-2">
                    {activePatch.harmonics.map((h, i) => {
                      const colors = [
                        "var(--tge-oled-orange)",
                        "var(--tge-oled-cobalt)",
                        "var(--tge-oled-ochre)",
                        "var(--tge-oled-mint)",
                      ];
                      return (
                        <div
                          key={i}
                          className="flex h-full flex-col items-center justify-end gap-1"
                        >
                          <div
                            style={{
                              height: `${h}%`,
                              backgroundColor: colors[i % colors.length],
                              borderRadius: "var(--tge-radius-xs)",
                            }}
                            className="tge-ctrl w-full"
                          />
                          <span
                            style={{ color: "var(--tge-oled-muted)" }}
                            className="tge-tabular font-mono text-[9px]"
                          >
                            H{i + 1}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </TgeOledScreen>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    {
                      code: "ENC-A",
                      label: "CUTOFF",
                      val: activePatch.coords[0],
                      tone: "signal" as TgeTone,
                    },
                    {
                      code: "ENC-B",
                      label: "RESON",
                      val: activePatch.coords[1],
                      tone: "cobalt" as TgeTone,
                    },
                    {
                      code: "ENC-C",
                      label: "DRIVE",
                      val: activePatch.coords[2],
                      tone: "ochre" as TgeTone,
                    },
                    {
                      code: "ENC-D",
                      label: "LFO",
                      val: activePatch.coords[3],
                      tone: "mint" as TgeTone,
                    },
                  ].map((c) => (
                    <div
                      key={c.code}
                      style={{
                        backgroundColor: "var(--tge-elevated)",
                        borderColor: "var(--tge-hairline)",
                        borderRadius: "var(--tge-radius-sm)",
                      }}
                      className="border p-2.5"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="tge-silk text-[var(--tge-ink-muted)]">{c.code}</span>
                        <TgeBadge tone={c.tone} dot mono>
                          {c.val}%
                        </TgeBadge>
                      </div>
                      <div className="mt-1.5 text-[11px] font-medium text-[var(--tge-ink-secondary)]">
                        {c.label}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs leading-relaxed text-[var(--tge-ink-secondary)] sm:text-sm">
                  {isZh ? activePatch.noteZh : activePatch.noteEn}
                </p>
              </div>
            </TgePanel>

            <TgePanel
              silkLabel="FIELD SESSION LOGBOOK"
              header={
                <span className="inline-flex items-center gap-2">
                  <BookOpen size={14} style={{ color: "var(--tge-mint-ink)" }} />
                  <span>{isZh ? "外景采样记录流" : "Field Session Log"}</span>
                </span>
              }
            >
              <div className="space-y-3">
                <form onSubmit={appendNote} className="flex flex-col gap-2 sm:flex-row">
                  <div className="min-w-0 flex-1">
                    <TgeInput
                      value={draftNote}
                      onChange={(e) => setDraftNote(e.target.value)}
                      placeholder={
                        isZh
                          ? "记录编码器微调或外景采样麦克风摆位..."
                          : "Append encoder tweak or field microphone placement..."
                      }
                      aria-label={isZh ? "新增采样记录" : "Add session note"}
                    />
                  </div>
                  <TgeButton type="submit" variant="primary" size="md">
                    <Send size={13} />
                    <span>{isZh ? "写入日志" : "Log Note"}</span>
                  </TgeButton>
                </form>

                <div className="divide-y divide-[var(--tge-hairline)]">
                  {notes.map((n, idx) => (
                    <div
                      key={`${n.time}-${idx}`}
                      className="flex items-start gap-3 py-2.5 first:pt-1 last:pb-0"
                    >
                      <span
                        style={{
                          backgroundColor: "var(--tge-recessed)",
                          borderColor: "var(--tge-line)",
                          borderRadius: "var(--tge-radius-xs)",
                          fontFamily: "var(--tge-font-mono)",
                        }}
                        className="tge-tabular shrink-0 border px-1.5 py-0.5 text-[10px] font-semibold text-[var(--tge-ink-muted)]"
                      >
                        {n.time}
                      </span>
                      <p className="min-w-0 text-xs leading-relaxed text-[var(--tge-ink-secondary)]">
                        {n.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </TgePanel>
          </div>
        </div>
      </main>
    </div>
  );
}
