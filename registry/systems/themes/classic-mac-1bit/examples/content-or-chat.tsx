import { Eraser, FileText, Grid2x2, Paintbrush, RefreshCw, Trash2 } from "lucide-react";
import * as React from "react";
import { MacBadge, MacButton, MacIcon, MacMenuBar, MacWindow, type MacLocale } from "../primitives";

const GRID_SIZE = 12;

type PaintTool = "pencil" | "eraser";
type PresetKey = "crt" | "floppy" | "heart" | "bomb";

const PIXEL_PRESETS: Record<PresetKey, string[]> = {
  crt: [
    "..11111111..",
    ".1........1.",
    ".1.111111.1.",
    ".1.1....1.1.",
    ".1.1.11.1.1.",
    ".1.1....1.1.",
    ".1.111111.1.",
    ".1........1.",
    ".1.1..111.1.",
    ".1........1.",
    "..11111111..",
    "...111111...",
  ],
  floppy: [
    ".111111111..",
    ".1..1111.11.",
    ".1..11.1..1.",
    ".1..1111..1.",
    ".1........1.",
    ".1.111111.1.",
    ".1.1....1.1.",
    ".1.1.11.1.1.",
    ".1.1....1.1.",
    ".1.111111.1.",
    ".1111111111.",
    "............",
  ],
  heart: [
    "............",
    "..111..111..",
    ".1111111111.",
    ".1111111111.",
    ".1111111111.",
    "..11111111..",
    "...111111...",
    "....1111....",
    ".....11.....",
    "............",
    "............",
    "............",
  ],
  bomb: [
    "........1.1.",
    ".......1....",
    "......1.....",
    "....1111....",
    "...111111...",
    "..11.11111..",
    "..1.111111..",
    "..11111111..",
    "..11111111..",
    "...111111...",
    "....1111....",
    "............",
  ],
};

function parsePreset(rows: string[]): boolean[] {
  const out: boolean[] = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      out.push(rows[r]?.[c] === "1");
    }
  }
  return out;
}

export default function ClassicMac1BitContentOrChat({ locale = "zh" }: { locale?: MacLocale }) {
  const isZh = locale === "zh";
  const [pixels, setPixels] = React.useState<boolean[]>(() => parsePreset(PIXEL_PRESETS.crt));
  const [tool, setTool] = React.useState<PaintTool>("pencil");
  const [activePreset, setActivePreset] = React.useState<PresetKey>("crt");
  const [lastCoord, setLastCoord] = React.useState<{ x: number; y: number }>({ x: 5, y: 4 });

  // Classic 4-page tear-corner NotePad desk accessory state
  const [pageIdx, setPageIdx] = React.useState(0);
  const [notes, setNotes] = React.useState<string[]>(() =>
    isZh
      ? [
          "1984-01-24 · DeskSystem 6.0 像素图标草稿：\n- 保持 1px 闭合描边\n- 用 2×2 棋盘抖动表达阴影，绝不用灰阶",
          "快捷键清单：\n- Return：触发双框默认 OK 按钮\n- Click：在左侧 12×12 点阵格上逐像素绘制",
          "今日软盘备份计划：\n1. 复制 DeskPaint 1.2 到 800K 软盘\n2. 校验 System 6.0.8 锁定状态",
          "空白便签页 4：\n在此继续输入你的黑白桌面设计笔记...",
        ]
      : [
          "Jan 24 · DeskSystem 6.0 Icon Spec:\n- Keep outer outlines crisp at 1px\n- Use 2x2 checkerboard dither instead of soft gray",
          "Desk Shortcuts:\n- Return: confirms double-outlined OK pill\n- Click cells on left to paint 1-bit sprites",
          "Floppy Backup Checklist:\n1. Copy DeskPaint 1.2 to 800K disk\n2. Lock System 6.0.8 before ejecting",
          "Blank NotePad Page 4:\nType fresh monochrome notes right here...",
        ]
  );

  const filledCount = pixels.filter(Boolean).length;
  const fillPercent = Math.round((filledCount / (GRID_SIZE * GRID_SIZE)) * 100);

  const handleCellAction = (index: number) => {
    const x = index % GRID_SIZE;
    const y = Math.floor(index / GRID_SIZE);
    setLastCoord({ x, y });
    setPixels((prev) => {
      const next = [...prev];
      next[index] = tool === "pencil" ? !prev[index] : false;
      return next;
    });
  };

  const applyPreset = (key: PresetKey) => {
    setActivePreset(key);
    setPixels(parsePreset(PIXEL_PRESETS[key]));
  };

  const invertCanvas = () => {
    setPixels((prev) => prev.map((v) => !v));
  };

  const fillCheckerboard = () => {
    setPixels(
      Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => {
        const r = Math.floor(i / GRID_SIZE);
        const c = i % GRID_SIZE;
        return (r + c) % 2 === 0;
      })
    );
  };

  const clearCanvas = () => {
    setPixels(Array.from({ length: GRID_SIZE * GRID_SIZE }, () => false));
  };

  const updateCurrentNote = (val: string) => {
    setNotes((prev) => prev.map((item, idx) => (idx === pageIdx ? val : item)));
  };

  return (
    <div className="mac-root mac-dither-desktop min-h-full w-full overflow-x-hidden">
      <MacMenuBar
        items={[
          { id: "file", label: isZh ? "文件" : "File" },
          { id: "edit", label: isZh ? "编辑" : "Edit" },
          { id: "goodies", label: isZh ? "图案工具" : "Goodies" },
          { id: "font", label: isZh ? "字体" : "Font" },
        ]}
        activeItem="goodies"
        clockText="2:14 PM"
        rightSlot={
          <MacBadge tone="invert">
            <span>FATBITS 12×12</span>
          </MacBadge>
        }
      />

      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-9">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Window (7 cols): Interactive 12x12 FatBits 1-Bit Pixel Canvas */}
          <MacWindow
            title={
              isZh ? "DeskPaint 1.2 — 1-Bit 点阵像素画板" : "DeskPaint 1.2 — 1-Bit FatBits Canvas"
            }
            active
            className="lg:col-span-7"
            statusBar={
              <>
                <span>
                  {isZh
                    ? `坐标 (${lastCoord.x}, ${lastCoord.y}) · 墨点覆盖 ${fillPercent}%`
                    : `XY (${lastCoord.x}, ${lastCoord.y}) · INK ${fillPercent}%`}
                </span>
                <span>12 × 12 BITMAP · 1-BIT</span>
              </>
            }
          >
            {/* Tool & Preset Toolbar */}
            <div
              style={{ borderColor: "var(--mac-border)" }}
              className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <MacButton
                  size="sm"
                  variant={tool === "pencil" ? "invert" : "standard"}
                  onClick={() => setTool("pencil")}
                >
                  <MacIcon icon={Paintbrush} size="xs" />
                  <span>{isZh ? "铅笔" : "Pencil"}</span>
                </MacButton>
                <MacButton
                  size="sm"
                  variant={tool === "eraser" ? "invert" : "standard"}
                  onClick={() => setTool("eraser")}
                >
                  <MacIcon icon={Eraser} size="xs" />
                  <span>{isZh ? "橡皮" : "Eraser"}</span>
                </MacButton>
                <MacButton size="sm" variant="standard" onClick={invertCanvas}>
                  <MacIcon icon={RefreshCw} size="xs" />
                  <span>{isZh ? "反色" : "Invert"}</span>
                </MacButton>
                <MacButton size="sm" variant="standard" onClick={fillCheckerboard}>
                  <MacIcon icon={Grid2x2} size="xs" />
                  <span>{isZh ? "2×2 抖动" : "Dither"}</span>
                </MacButton>
                <MacButton size="sm" variant="standard" onClick={clearCanvas}>
                  <MacIcon icon={Trash2} size="xs" />
                  <span>{isZh ? "清空" : "Clear"}</span>
                </MacButton>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-start">
              {/* Interactive 12x12 FatBits Pixel Grid */}
              <div className="min-w-0 sm:col-span-8">
                <div
                  role="grid"
                  aria-label={isZh ? "12x12 黑白像素画布" : "12x12 1-Bit Pixel Canvas"}
                  style={{ borderColor: "var(--mac-border)" }}
                  className="grid aspect-square w-full max-w-[340px] grid-cols-12 border-2 bg-[var(--mac-bg)]"
                >
                  {pixels.map((filled, idx) => {
                    const x = idx % GRID_SIZE;
                    const y = Math.floor(idx / GRID_SIZE);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleCellAction(idx)}
                        aria-label={`Pixel ${x},${y} ${filled ? "on" : "off"}`}
                        aria-pressed={filled}
                        style={{
                          backgroundColor: filled ? "var(--mac-bg-invert)" : "var(--mac-bg)",
                          borderColor: "var(--mac-dither-subtle)",
                        }}
                        className="cursor-crosshair border-[0.5px] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-[var(--mac-border)]"
                      />
                    );
                  })}
                </div>
              </div>

              {/* 1x Actual-Size Preview & Stamp Presets */}
              <div className="min-w-0 space-y-4 sm:col-span-4">
                <div
                  style={{ borderColor: "var(--mac-border)" }}
                  className="border-[1.5px] p-3 text-center"
                >
                  <div className="mac-display mb-2 text-[10px] font-bold uppercase">
                    {isZh ? "1× 实际尺寸预览" : "1x Actual Size"}
                  </div>
                  <div className="flex justify-center">
                    <svg
                      viewBox={`0 0 ${GRID_SIZE} ${GRID_SIZE}`}
                      shapeRendering="crispEdges"
                      style={{
                        borderColor: "var(--mac-border)",
                        backgroundColor: "var(--mac-bg)",
                      }}
                      className="h-16 w-16 border"
                      aria-hidden="true"
                    >
                      {pixels.map((filled, idx) =>
                        filled ? (
                          <rect
                            key={idx}
                            x={idx % GRID_SIZE}
                            y={Math.floor(idx / GRID_SIZE)}
                            width="1"
                            height="1"
                            fill="var(--mac-ink)"
                          />
                        ) : null
                      )}
                    </svg>
                  </div>
                  <div className="mac-mono mt-2 text-[10px] text-[var(--mac-ink-muted)]">
                    {filledCount} / {GRID_SIZE * GRID_SIZE} px
                  </div>
                </div>

                <div>
                  <div className="mac-display mb-2 text-[10px] font-bold uppercase">
                    {isZh ? "经典预设印章" : "Bitmap Presets"}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-1">
                    {(
                      [
                        { id: "crt", zh: "笑脸 CRT", en: "Happy CRT" },
                        { id: "floppy", zh: "3.5 软盘", en: "Floppy 800K" },
                        { id: "heart", zh: "像素心形", en: "Pixel Heart" },
                        { id: "bomb", zh: "系统炸弹", en: "System Bomb" },
                      ] as const
                    ).map((preset) => (
                      <MacButton
                        key={preset.id}
                        size="sm"
                        variant={activePreset === preset.id ? "invert" : "standard"}
                        onClick={() => applyPreset(preset.id)}
                        className="w-full"
                      >
                        <span>{isZh ? preset.zh : preset.en}</span>
                      </MacButton>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </MacWindow>

          {/* Right Window (5 cols): Classic Tear-Corner DeskSystem NotePad */}
          <MacWindow
            title={isZh ? "便签本 (NotePad)" : "NotePad Desk Accessory"}
            active={false}
            className="lg:col-span-5"
            statusBar={
              <>
                <span className="inline-flex items-center gap-1.5">
                  <MacIcon icon={FileText} size="xs" />
                  <span>
                    {isZh
                      ? `第 ${pageIdx + 1} 页 / 共 ${notes.length} 页`
                      : `Page ${pageIdx + 1} of ${notes.length}`}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span>EDIT</span>
                  <span
                    style={{ backgroundColor: "var(--mac-ink)" }}
                    className="mac-cursor-blink inline-block h-3 w-1.5"
                    aria-hidden="true"
                  />
                </span>
              </>
            }
          >
            <div className="space-y-3">
              <textarea
                value={notes[pageIdx]}
                onChange={(e) => updateCurrentNote(e.target.value)}
                rows={10}
                aria-label={isZh ? "便签内容" : "NotePad page text"}
                style={{
                  borderColor: "var(--mac-border)",
                  backgroundColor: "var(--mac-bg)",
                  color: "var(--mac-ink)",
                }}
                className="mac-mono w-full resize-y border-[1.5px] p-3 text-xs leading-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mac-border)]"
              />

              {/* Authentic Folded Dog-Ear Page Turner Footer */}
              <div
                style={{ borderColor: "var(--mac-border)" }}
                className="flex flex-wrap items-center justify-between gap-3 border-t-[1.5px] pt-3"
              >
                <button
                  type="button"
                  onClick={() => setPageIdx((p) => (p + 1) % notes.length)}
                  style={{ borderColor: "var(--mac-border)" }}
                  className="mac-transition inline-flex cursor-pointer items-center gap-2 border-[1.5px] px-2.5 py-1 hover:bg-[var(--mac-bg-invert)] hover:text-[var(--mac-ink-invert)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mac-border)]"
                >
                  <svg viewBox="0 0 18 18" className="h-4 w-4 shrink-0" aria-hidden="true">
                    <path
                      d="M1 1h16v16H7L1 11V1z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path d="M1 11h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <span className="mac-display text-[10px] font-bold">
                    {isZh ? "翻折下一页" : "Turn Dog-Ear Page"}
                  </span>
                </button>

                <div className="flex items-center gap-1">
                  {notes.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setPageIdx(i)}
                      style={{
                        borderColor: "var(--mac-border)",
                        backgroundColor: pageIdx === i ? "var(--mac-bg-invert)" : "var(--mac-bg)",
                        color: pageIdx === i ? "var(--mac-ink-invert)" : "var(--mac-ink)",
                      }}
                      className="mac-mono h-6 w-6 cursor-pointer border text-[11px] font-bold focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--mac-border)]"
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </MacWindow>
        </div>
      </div>
    </div>
  );
}
