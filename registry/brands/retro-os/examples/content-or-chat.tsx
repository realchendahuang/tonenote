import * as React from "react";
import {
  RosBevelWell,
  RosButton,
  RosEraToolbar,
  RosGroupBox,
  RosPixelGlyph,
  RosShell,
  RosWindow,
  type RosEraMode,
  type RosLocale,
} from "../primitives";

interface SynthTrack {
  id: number;
  code: string;
  title: { zh: string; en: string };
  artist: string;
  bpm: number;
  duration: string;
  freq: string;
}

const TRACKS: SynthTrack[] = [
  {
    id: 1,
    code: "01",
    title: { zh: "午夜青绿电波", en: "Midnight Teal FM" },
    artist: "COASTLINE-96",
    bpm: 108,
    duration: "03:42",
    freq: "96.4 MHZ",
  },
  {
    id: 2,
    code: "02",
    title: { zh: "软盘驱动器蓝调", en: "Floppy Drive Blues" },
    artist: "DISK-A UNIT",
    bpm: 94,
    duration: "04:15",
    freq: "101.2 MHZ",
  },
  {
    id: 3,
    code: "03",
    title: { zh: "棋盘抖动日落", en: "Dithered Sunset Loop" },
    artist: "PALETTE 256",
    bpm: 116,
    duration: "02:58",
    freq: "104.8 MHZ",
  },
  {
    id: 4,
    code: "04",
    title: { zh: "拨号握手协奏曲", en: "V.90 Handshake Dub" },
    artist: "BAUD 56600",
    bpm: 122,
    duration: "03:29",
    freq: "107.6 MHZ",
  },
];

const VGA_PALETTE = [
  "#000000",
  "#000080",
  "#008080",
  "#008000",
  "#800080",
  "#c00000",
  "#eab308",
  "#ffffff",
];

// Initial 8x8 pixel floppy / smiley pattern
const INITIAL_CANVAS: string[] = [
  "#008080", "#008080", "#000080", "#000080", "#000080", "#000080", "#008080", "#008080",
  "#008080", "#000080", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#000080", "#008080",
  "#000080", "#ffffff", "#000000", "#ffffff", "#ffffff", "#000000", "#ffffff", "#000080",
  "#000080", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#000080",
  "#000080", "#ffffff", "#000000", "#ffffff", "#ffffff", "#000000", "#ffffff", "#000080",
  "#000080", "#ffffff", "#ffffff", "#000000", "#000000", "#ffffff", "#ffffff", "#000080",
  "#008080", "#000080", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#000080", "#008080",
  "#008080", "#008080", "#000080", "#000080", "#000080", "#000080", "#008080", "#008080",
];

export default function RetroOsMediaExample({ locale = "zh" }: { locale?: RosLocale }) {
  const isZh = locale === "zh";

  const [era, setEra] = React.useState<RosEraMode>("win95");
  const [trackIndex, setTrackIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [volume, setVolume] = React.useState(78);
  const [padTab, setPadTab] = React.useState<"paint" | "notepad">("paint");
  const [brushColor, setBrushColor] = React.useState<string>("#000080");
  const [pixels, setPixels] = React.useState<string[]>(INITIAL_CANVAS);
  const [noteText, setNoteText] = React.useState(
    "1996-08-24 STUDIO LOG\n---------------------\n- Checked 4-edge 2px bevel contrast\n- Exported 16-color VGA palette\n- Recording Track 01 on Tape Deck A"
  );

  const activeTrack = TRACKS[trackIndex] ?? TRACKS[0];

  const handlePrev = () => {
    setTrackIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleNext = () => {
    setTrackIndex((i) => (i + 1) % TRACKS.length);
  };

  const handlePaintCell = (idx: number) => {
    setPixels((prev) => {
      const next = [...prev];
      next[idx] = brushColor;
      return next;
    });
  };

  return (
    <RosShell wallpaper="dither" className="min-h-[680px]">
      <div className="mx-auto max-w-[1240px] space-y-4 p-3 sm:p-5">
        <RosEraToolbar
          era={era}
          onEraChange={setEra}
          locale={locale}
          desktopLabel={
            isZh ? "MEDIA_DECK 96 // 音频电台与像素画板" : "MEDIA_DECK 96 // CD SYNTH & PIXEL PAINT"
          }
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* LEFT: Retro Audio CD / Synth Radio Player */}
          <RosWindow
            era={era}
            icon="cd"
            title={
              isZh
                ? "DISC_96.EXE — 复古 CD / 合成器电台播放器"
                : "DISC_96.EXE — RETRO AUDIO CD & SYNTH RADIO"
            }
            className="min-w-0 lg:col-span-6"
            statusBar={
              <>
                <div className="ros-bevel-tray px-2 py-0.5">
                  {playing ? (isZh ? "正在播放" : "PLAYING") : isZh ? "已暂停" : "PAUSED"}
                </div>
                <div className="ros-bevel-tray px-2 py-0.5">
                  44.1 KHZ · 16-BIT STEREO · VOL {volume}%
                </div>
              </>
            }
          >
            <div className="space-y-4">
              {/* Sunken Black LCD Display + Stepped Pixel Equalizer */}
              <div
                style={{ backgroundColor: "var(--ros-lcd-bg)", color: "var(--ros-lcd-ink)" }}
                className="ros-bevel-sunken space-y-3 p-3.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div
                      style={{ color: "var(--ros-lcd-amber)" }}
                      className="text-[10px] font-bold tracking-[0.08em]"
                    >
                      TRACK [{activeTrack.code}] // {activeTrack.freq} // {activeTrack.bpm} BPM
                    </div>
                    <div className="ros-font-lcd mt-0.5 truncate text-2xl leading-none tracking-[0.04em]">
                      {isZh ? activeTrack.title.zh : activeTrack.title.en}
                    </div>
                    <div className="mt-1 text-[11px] opacity-85">{activeTrack.artist}</div>
                  </div>
                  <div className="ros-font-lcd shrink-0 text-right text-3xl leading-none">
                    {activeTrack.duration}
                  </div>
                </div>

                {/* Live Stepped 12-Band Pixel Equalizer */}
                <div className="border-t border-[#1e3d24] pt-2.5">
                  <div className="mb-1 flex items-center justify-between text-[10px] opacity-80">
                    <span>SPECTRUM EQ // 60HZ — 16KHZ</span>
                    <span>{playing ? "SIGNAL LOCK" : "STANDBY"}</span>
                  </div>
                  <div className="flex h-12 items-end gap-1.5">
                    {[60, 140, 260, 80, 320, 190, 40, 280, 120, 210, 350, 95].map((delay, idx) => (
                      <div key={idx} className="flex h-full flex-1 items-end bg-[#0f2414]">
                        <div
                          style={{
                            backgroundColor:
                              idx >= 9
                                ? "var(--ros-lcd-amber)"
                                : "var(--ros-lcd-ink)",
                            animationDelay: `${delay}ms`,
                            animationPlayState: playing ? "running" : "paused",
                          }}
                          className="ros-eq-bar h-full w-full"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Classic Bevel Transport Deck */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <RosButton size="sm" onClick={handlePrev} aria-label="Previous track">
                    |&lt;
                  </RosButton>
                  <RosButton
                    size="sm"
                    defaultAction
                    pressed={playing}
                    onClick={() => setPlaying(true)}
                  >
                    ▶ {isZh ? "播放" : "Play"}
                  </RosButton>
                  <RosButton
                    size="sm"
                    pressed={!playing}
                    onClick={() => setPlaying(false)}
                  >
                    || {isZh ? "暂停" : "Pause"}
                  </RosButton>
                  <RosButton size="sm" onClick={handleNext} aria-label="Next track">
                    &gt;|
                  </RosButton>
                </div>

                <div className="flex min-w-0 items-center gap-2 text-[11px] font-bold">
                  <RosPixelGlyph kind="speaker" size={16} />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={volume}
                    aria-label={isZh ? "主音量" : "Master volume"}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    style={{ accentColor: "var(--ros-selection)" }}
                    className="w-24 cursor-pointer"
                  />
                  <span className="w-8 text-right">{volume}%</span>
                </div>
              </div>

              {/* Sunken Playlist Listbox */}
              <RosGroupBox legend={isZh ? "光盘曲目表 (TRACK LIST)" : "CD TRACK LIST"}>
                <RosBevelWell className="p-1.5">
                  <div className="space-y-0.5 text-xs">
                    {TRACKS.map((t, idx) => {
                      const active = idx === trackIndex;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setTrackIndex(idx);
                            setPlaying(true);
                          }}
                          style={
                            active
                              ? {
                                  backgroundColor: "var(--ros-selection)",
                                  color: "var(--ros-selection-ink)",
                                  outline: "1px dotted #ffffff",
                                  outlineOffset: "-1px",
                                }
                              : undefined
                          }
                          className="flex w-full cursor-pointer items-center justify-between gap-2 px-2 py-1 text-left font-bold"
                        >
                          <span className="truncate">
                            {t.code}. {isZh ? t.title.zh : t.title.en}
                          </span>
                          <span className="shrink-0 text-[11px] opacity-85">{t.duration}</span>
                        </button>
                      );
                    })}
                  </div>
                </RosBevelWell>
              </RosGroupBox>
            </div>
          </RosWindow>

          {/* RIGHT: Interactive VGA Pixel Paint & Classic Notepad */}
          <RosWindow
            era={era}
            icon="notepad"
            title={
              padTab === "paint"
                ? isZh
                  ? "PAINT_96.BMP — VGA 像素画板"
                  : "PAINT_96.BMP — VGA PIXEL PAINT"
                : isZh
                  ? "NOTE_96.TXT — 复古记事本"
                  : "NOTE_96.TXT — CLASSIC NOTEPAD"
            }
            className="min-w-0 lg:col-span-6"
            menuBar={
              <div className="flex flex-wrap items-center gap-2">
                <RosButton
                  size="xs"
                  pressed={padTab === "paint"}
                  onClick={() => setPadTab("paint")}
                >
                  {isZh ? "像素画板 (.BMP)" : "Pixel Paint (.BMP)"}
                </RosButton>
                <RosButton
                  size="xs"
                  pressed={padTab === "notepad"}
                  onClick={() => setPadTab("notepad")}
                >
                  {isZh ? "记事本 (.TXT)" : "Note Pad (.TXT)"}
                </RosButton>
              </div>
            }
            statusBar={
              <>
                <div className="ros-bevel-tray px-2 py-0.5">
                  {padTab === "paint"
                    ? isZh
                      ? "8×8 像素格 · 点击方格填色"
                      : "8x8 Pixel Grid · Click cells to paint"
                    : `${noteText.length} ${isZh ? "字符" : "chars"} · ${noteText.split("\n").length} ${isZh ? "行" : "lines"}`}
                </div>
                <div className="ros-bevel-tray px-2 py-0.5">VGA-16</div>
              </>
            }
          >
            {padTab === "paint" ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1">
                    {VGA_PALETTE.map((hex) => {
                      const active = brushColor === hex;
                      return (
                        <button
                          key={hex}
                          type="button"
                          aria-label={`VGA color ${hex}`}
                          onClick={() => setBrushColor(hex)}
                          style={{
                            backgroundColor: hex,
                            outline: active ? "2px solid var(--ros-ink)" : "none",
                            outlineOffset: "1px",
                          }}
                          className="ros-bevel-sunken h-6 w-6 cursor-pointer"
                        />
                      );
                    })}
                  </div>
                  <div className="flex gap-1.5">
                    <RosButton size="xs" onClick={() => setPixels(INITIAL_CANVAS)}>
                      {isZh ? "重置图章" : "Reset Stamp"}
                    </RosButton>
                    <RosButton
                      size="xs"
                      onClick={() => setPixels(Array(64).fill("#ffffff"))}
                    >
                      {isZh ? "清空画布" : "Clear"}
                    </RosButton>
                  </div>
                </div>

                {/* Clickable 8x8 Pixel Canvas inside Sunken Well */}
                <div className="ros-dither-checker flex justify-center p-4">
                  <div className="ros-bevel-sunken grid w-full max-w-[260px] grid-cols-8 gap-0 p-1">
                    {pixels.map((hex, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Pixel ${idx + 1}`}
                        onClick={() => handlePaintCell(idx)}
                        style={{ backgroundColor: hex }}
                        className="aspect-square w-full cursor-crosshair border border-[#808080]/30"
                      />
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-[var(--ros-ink-secondary)]">
                  {isZh
                    ? "提示：选择上方 8 色 VGA 调色板并点击方格直接绘制像素图标，点击「记事本 (.TXT)」可切换经典纯文本笔记。"
                    : "Tip: Pick a VGA swatch above and click any grid cell to edit the pixel icon, or switch to Note Pad (.TXT) for scratch notes."}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <textarea
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  rows={10}
                  aria-label={isZh ? "复古记事本编辑区" : "Classic notepad editor"}
                  className="ros-bevel-sunken w-full resize-none p-2.5 text-xs leading-relaxed text-[var(--ros-ink)] focus:outline-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-[var(--ros-ink-muted)]">
                    UTF-8 · CRLF · {isZh ? "自动换行已开启" : "Word Wrap ON"}
                  </span>
                  <RosButton
                    size="sm"
                    onClick={() =>
                      setNoteText((prev) =>
                        `${prev}\n[${new Date().toTimeString().slice(0, 5)}] ${
                          isZh ? "已记录电台曲目 " : "Logged track "
                        }${activeTrack.code}`
                      )
                    }
                  >
                    {isZh ? "插入时间戳" : "Stamp Time"}
                  </RosButton>
                </div>
              </div>
            )}
          </RosWindow>
        </div>
      </div>
    </RosShell>
  );
}
