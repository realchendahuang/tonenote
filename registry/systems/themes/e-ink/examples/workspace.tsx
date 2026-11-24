import {
  CheckSquare,
  Eraser,
  FileText,
  FolderOpen,
  Grid,
  Highlighter,
  Layers,
  PenTool,
  Pencil,
  Plus,
  RefreshCw,
  Square,
  Trash2,
} from "lucide-react";
import * as React from "react";
import {
  EInkBadge,
  EInkButton,
  EInkIcon,
  EInkRefreshSurface,
  EInkSegmented,
  EInkStatusBar,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type PaperTemplate = "ruled" | "dot" | "grid" | "blank";
type StylusTool = "fineliner" | "calligraphy" | "pencil" | "highlighter";

interface NoteEntry {
  id: string;
  checked: boolean;
  time: string;
  text: { zh: string; en: string };
}

interface NotebookMeta {
  id: string;
  count: number;
  updated: string;
  template: PaperTemplate;
  name: { zh: string; en: string };
}

const NOTEBOOKS: NotebookMeta[] = [
  {
    id: "nb-field",
    count: 14,
    updated: "10:24",
    template: "ruled",
    name: { zh: "读书摘录与日常思考", en: "Reading & Daily Notes" },
  },
  {
    id: "nb-arch",
    count: 8,
    updated: "09:12",
    template: "dot",
    name: { zh: "信息架构草图本", en: "Architecture Sketchpad" },
  },
  {
    id: "nb-meeting",
    count: 21,
    updated: "YEST",
    template: "grid",
    name: { zh: "每周复盘方格簿", en: "Weekly Review Grid" },
  },
  {
    id: "nb-blank",
    count: 5,
    updated: "NOV 18",
    template: "blank",
    name: { zh: "无拘束空白稿纸", en: "Freeform Blank Folio" },
  },
];

const INITIAL_NOTES: NoteEntry[] = [
  {
    id: "n-1",
    checked: true,
    time: "08:40",
    text: {
      zh: "精读《宁静计算》第三章，整理关于反射光与专注力曲线的批注。",
      en: "Finish Chapter III of Calm Computing and extract notes on ambient light vs focus depth.",
    },
  },
  {
    id: "n-2",
    checked: true,
    time: "09:15",
    text: {
      zh: "对比 Regal GC16 (180ms) 与 Fast A2 (45ms) 在快速书写时的残影差异。",
      en: "Benchmark Regal GC16 (180ms) vs Fast A2 (45ms) ghosting during rapid stylus strokes.",
    },
  },
  {
    id: "n-3",
    checked: false,
    time: "10:05",
    text: {
      zh: "将本周 4 篇无干扰长文手稿导出为纯灰阶 PDF 归档。",
      en: "Export four distraction-free manuscript drafts as 16-level grayscale archival PDFs.",
    },
  },
  {
    id: "n-4",
    checked: false,
    time: "10:22",
    text: {
      zh: "切换点阵模板，手绘电子纸读书器三栏目录线框结构。",
      en: "Switch to dot grid template and wireframe the three-zone monochrome TOC layout.",
    },
  },
];

export default function EInkWorkspaceExample({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";

  const [activeNotebook, setActiveNotebook] = React.useState("nb-field");
  const [template, setTemplate] = React.useState<PaperTemplate>("ruled");
  const [tool, setTool] = React.useState<StylusTool>("fineliner");
  const [strokeWeight, setStrokeWeight] = React.useState<"0.4" | "0.8" | "1.6">("0.8");
  const [showSketchLayer, setShowSketchLayer] = React.useState(true);
  const [notes, setNotes] = React.useState<NoteEntry[]>(INITIAL_NOTES);
  const [draftInput, setDraftInput] = React.useState("");
  const [flashEnabled, setFlashEnabled] = React.useState(true);
  const [refreshSignal, setRefreshSignal] = React.useState(0);

  const triggerFlash = () => setRefreshSignal((n) => n + 1);

  const handleSelectNotebook = (nb: NotebookMeta) => {
    setActiveNotebook(nb.id);
    setTemplate(nb.template);
    triggerFlash();
  };

  const handleTemplateChange = (next: PaperTemplate) => {
    setTemplate(next);
    triggerFlash();
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftInput.trim();
    if (!cleaned) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `n-${Date.now()}`,
        checked: false,
        time: "NOW",
        text: { zh: cleaned, en: cleaned },
      },
    ]);
    setDraftInput("");
  };

  const toggleNote = (id: string) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, checked: !n.checked } : n)));
  };

  const removeNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const paperClass =
    template === "ruled"
      ? "ink-paper-ruled"
      : template === "dot"
        ? "ink-paper-dot"
        : template === "grid"
          ? "ink-paper-grid"
          : "bg-[var(--ink-page)]";

  const currentNotebook = NOTEBOOKS.find((n) => n.id === activeNotebook) ?? NOTEBOOKS[0];

  const TOOLS: { id: StylusTool; icon: typeof PenTool; zh: string; en: string; shade: string }[] = [
    { id: "fineliner", icon: PenTool, zh: "针管笔", en: "Fineliner", shade: "G0 · 100%" },
    { id: "calligraphy", icon: Pencil, zh: "钢笔墨", en: "Calligraphy", shade: "G1 · 90%" },
    { id: "pencil", icon: Eraser, zh: "2B 铅笔", en: "Pencil 2B", shade: "G5 · 60%" },
    { id: "highlighter", icon: Highlighter, zh: "灰阶标", en: "Gray Mark", shade: "G10 · 30%" },
  ];

  const activeToolMeta = TOOLS.find((t) => t.id === tool) ?? TOOLS[0];

  return (
    <div className="ink-root min-h-full w-full overflow-x-hidden">
      <EInkStatusBar
        locale={locale}
        deviceLabel={isZh ? "REMARK PAPER · 笔记工作台" : "REMARK PAPER · NOTE TABLET"}
        battery="88% · 36d"
        flashEnabled={flashEnabled}
        onToggleFlash={() => setFlashEnabled((v) => !v)}
        onFullRefresh={triggerFlash}
        refreshMode="a2"
      />

      <EInkRefreshSurface
        refreshSignal={refreshSignal}
        flashEnabled={flashEnabled}
        mode="regal"
        className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6 sm:py-8"
      >
        {/* Top Toolbar */}
        <header
          style={{ borderColor: "var(--ink-border)" }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 pb-4"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <EInkBadge tone="ink">
                <EInkIcon icon={FileText} size="xs" />
                <span>{isZh ? "手写纸感工作台" : "PAPER TABLET WORKSPACE"}</span>
              </EInkBadge>
              <EInkBadge tone="outline">
                {isZh ? `笔刷: ${activeToolMeta.zh}` : `STYLUS: ${activeToolMeta.en.toUpperCase()}`}
              </EInkBadge>
            </div>
            <h1 className="ink-book mt-2 text-2xl font-medium text-[var(--ink-primary)] sm:text-3xl">
              {isZh ? currentNotebook.name.zh : currentNotebook.name.en}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <EInkSegmented
              value={template}
              onChange={(v) => handleTemplateChange(v)}
              options={[
                { value: "ruled", label: isZh ? "横线" : "Ruled" },
                { value: "dot", label: isZh ? "点阵" : "Dot" },
                { value: "grid", label: isZh ? "方格" : "Grid" },
                { value: "blank", label: isZh ? "空白" : "Blank" },
              ]}
            />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Folders & Stylus Palette */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            {/* Notebook Binder List */}
            <div
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="border-[1.5px] p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="ink-mono inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--ink-primary)]">
                  <EInkIcon icon={FolderOpen} size="xs" />
                  <span>{isZh ? "笔记本目录 (4)" : "NOTEBOOKS (4)"}</span>
                </span>
                <span className="ink-mono text-[10px] text-[var(--ink-muted)]">LOCAL ONLY</span>
              </div>

              <div className="space-y-1.5">
                {NOTEBOOKS.map((nb) => {
                  const selected = nb.id === activeNotebook;
                  return (
                    <button
                      key={nb.id}
                      type="button"
                      onClick={() => handleSelectNotebook(nb)}
                      style={{
                        borderColor: selected ? "var(--ink-border)" : "var(--ink-border-hair)",
                        backgroundColor: selected ? "var(--ink-primary)" : "var(--ink-page)",
                        color: selected ? "var(--ink-on-solid)" : "var(--ink-primary)",
                      }}
                      className="ink-snap flex w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2.5 text-left"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold">
                          {isZh ? nb.name.zh : nb.name.en}
                        </div>
                        <div
                          style={{
                            color: selected ? "var(--ink-on-solid)" : "var(--ink-muted)",
                          }}
                          className="ink-mono mt-0.5 text-[10px] uppercase"
                        >
                          {nb.template} · {nb.count} {isZh ? "页" : "pp"}
                        </div>
                      </div>
                      <span
                        style={{
                          color: selected ? "var(--ink-on-solid)" : "var(--ink-muted)",
                        }}
                        className="ink-mono shrink-0 text-[10px]"
                      >
                        {nb.updated}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Monochrome Stylus & Stroke Control */}
            <div
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="border-[1.5px] p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="ink-mono inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase">
                  <EInkIcon icon={PenTool} size="xs" />
                  <span>{isZh ? "灰阶笔具 · 4096 压感" : "MONOCHROME STYLUS"}</span>
                </span>
                <span className="ink-mono text-[10px] text-[var(--ink-muted)]">
                  {activeToolMeta.shade}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {TOOLS.map((item) => {
                  const active = item.id === tool;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTool(item.id)}
                      style={{
                        borderColor: "var(--ink-border)",
                        backgroundColor: active ? "var(--ink-primary)" : "var(--ink-page)",
                        color: active ? "var(--ink-on-solid)" : "var(--ink-primary)",
                      }}
                      className="ink-snap inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-2 text-xs font-medium"
                    >
                      <EInkIcon icon={item.icon} size="xs" />
                      <span>{isZh ? item.zh : item.en}</span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{ borderColor: "var(--ink-border-hair)" }}
                className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              >
                <span className="ink-mono text-[11px] text-[var(--ink-muted)]">
                  {isZh ? "笔锋线宽" : "STROKE WIDTH"}
                </span>
                <EInkSegmented
                  value={strokeWeight}
                  onChange={setStrokeWeight}
                  options={[
                    { value: "0.4", label: "0.4mm" },
                    { value: "0.8", label: "0.8mm" },
                    { value: "1.6", label: "1.6mm" },
                  ]}
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <EInkButton
                  size="sm"
                  variant={showSketchLayer ? "ink" : "paper"}
                  onClick={() => {
                    setShowSketchLayer((v) => !v);
                    triggerFlash();
                  }}
                >
                  <EInkIcon icon={Layers} size="xs" />
                  <span>
                    {showSketchLayer
                      ? isZh
                        ? "隐藏草图图层"
                        : "Hide Sketch Layer"
                      : isZh
                        ? "显示草图图层"
                        : "Show Sketch Layer"}
                  </span>
                </EInkButton>
                <EInkButton size="sm" variant="paper" onClick={triggerFlash}>
                  <EInkIcon icon={RefreshCw} size="xs" />
                  <span>{isZh ? "去残影全刷" : "Clear Ghosting"}</span>
                </EInkButton>
              </div>
            </div>
          </aside>

          {/* Right Column: Tactile Paper Sheet (Ruled / Dot / Grid / Blank) */}
          <div className="min-w-0 lg:col-span-8">
            <div
              style={{ borderColor: "var(--ink-border)" }}
              className={`min-h-[540px] border-2 p-5 sm:p-7 ${paperClass}`}
            >
              {/* Page Folio Header */}
              <div
                style={{
                  borderColor: "var(--ink-border)",
                  backgroundColor: "var(--ink-page)",
                }}
                className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] pb-3"
              >
                <div>
                  <span className="ink-mono text-[11px] font-semibold uppercase text-[var(--ink-primary)]">
                    {isZh
                      ? `第 01 页 · 模板: ${template.toUpperCase()}`
                      : `SHEET 01 · TEMPLATE: ${template.toUpperCase()}`}
                  </span>
                  <div className="ink-mono text-[10px] text-[var(--ink-muted)]">
                    {isZh
                      ? `当前工具: ${activeToolMeta.zh} (${strokeWeight}mm)`
                      : `ACTIVE PEN: ${activeToolMeta.en.toUpperCase()} (${strokeWeight}mm)`}
                  </div>
                </div>
                <EInkBadge tone="dither">
                  <EInkIcon icon={Grid} size="xs" />
                  <span>
                    {notes.filter((n) => n.checked).length}/{notes.length} DONE
                  </span>
                </EInkBadge>
              </div>

              {/* Optional Monochrome Wireframe Architecture Sketch Plate */}
              {showSketchLayer ? (
                <div
                  style={{
                    borderColor: "var(--ink-border)",
                    backgroundColor: "var(--ink-page)",
                  }}
                  className="mb-6 border-[1.5px] border-dashed p-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="ink-mono text-[10px] font-semibold uppercase text-[var(--ink-muted)]">
                      {isZh ? "手绘线框图层 · 0.8mm 碳黑墨" : "STYLUS WIREFRAME LAYER · CARBON INK"}
                    </span>
                    <span className="ink-mono text-[10px] text-[var(--ink-muted)]">
                      LAYER 02 · VISIBLE
                    </span>
                  </div>
                  <svg viewBox="0 0 560 118" className="h-auto w-full" aria-hidden="true">
                    {/* Left box */}
                    <rect
                      x="8"
                      y="18"
                      width="148"
                      height="76"
                      fill="none"
                      stroke="var(--ink-border)"
                      strokeWidth={
                        strokeWeight === "1.6" ? "2.4" : strokeWeight === "0.8" ? "1.6" : "1.1"
                      }
                    />
                    <text
                      x="22"
                      y="42"
                      fontSize="11"
                      fill="var(--ink-primary)"
                      fontFamily="var(--ink-font-mono)"
                    >
                      01. READ MODE
                    </text>
                    <line
                      x1="22"
                      y1="54"
                      x2="128"
                      y2="54"
                      stroke="var(--ink-border-mid)"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="22"
                      y1="68"
                      x2="108"
                      y2="68"
                      stroke="var(--ink-border-mid)"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="22"
                      y1="80"
                      x2="90"
                      y2="80"
                      stroke="var(--ink-border-mid)"
                      strokeWidth="1.2"
                    />

                    {/* Arrow 1 */}
                    <line
                      x1="164"
                      y1="56"
                      x2="202"
                      y2="56"
                      stroke="var(--ink-border)"
                      strokeWidth="1.5"
                    />
                    <polygon points="202,51 212,56 202,61" fill="var(--ink-primary)" />

                    {/* Center circle node */}
                    <rect
                      x="220"
                      y="18"
                      width="148"
                      height="76"
                      fill="var(--ink-surface)"
                      stroke="var(--ink-border)"
                      strokeWidth={
                        strokeWeight === "1.6" ? "2.4" : strokeWeight === "0.8" ? "1.6" : "1.1"
                      }
                    />
                    <text
                      x="234"
                      y="42"
                      fontSize="11"
                      fill="var(--ink-primary)"
                      fontFamily="var(--ink-font-mono)"
                    >
                      02. 180ms FLASH
                    </text>
                    <rect x="234" y="54" width="118" height="24" fill="var(--ink-primary)" />
                    <text
                      x="293"
                      y="70"
                      textAnchor="middle"
                      fontSize="10"
                      fill="var(--ink-on-solid)"
                      fontFamily="var(--ink-font-mono)"
                    >
                      REGAL GC16 PULSE
                    </text>

                    {/* Arrow 2 */}
                    <line
                      x1="376"
                      y1="56"
                      x2="414"
                      y2="56"
                      stroke="var(--ink-border)"
                      strokeWidth="1.5"
                    />
                    <polygon points="414,51 424,56 414,61" fill="var(--ink-primary)" />

                    {/* Right box */}
                    <rect
                      x="432"
                      y="18"
                      width="120"
                      height="76"
                      fill="none"
                      stroke="var(--ink-border)"
                      strokeWidth={
                        strokeWeight === "1.6" ? "2.4" : strokeWeight === "0.8" ? "1.6" : "1.1"
                      }
                    />
                    <text
                      x="444"
                      y="42"
                      fontSize="11"
                      fill="var(--ink-primary)"
                      fontFamily="var(--ink-font-mono)"
                    >
                      03. ARCHIVE
                    </text>
                    <circle
                      cx="492"
                      cy="68"
                      r="14"
                      stroke="var(--ink-border)"
                      strokeWidth="1.5"
                      fill="none"
                    />
                    <circle cx="492" cy="68" r="5" fill="var(--ink-primary)" />
                  </svg>
                </div>
              ) : null}

              {/* Ruled Notebook Entries */}
              <div className="space-y-2.5">
                {notes.map((entry) => (
                  <div
                    key={entry.id}
                    style={{
                      borderColor: "var(--ink-border-hair)",
                      backgroundColor: "var(--ink-page)",
                    }}
                    className="flex items-start justify-between gap-3 border px-3 py-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => toggleNote(entry.id)}
                      className="flex min-w-0 flex-1 cursor-pointer items-start gap-2.5 text-left"
                    >
                      <span className="mt-0.5 shrink-0 text-[var(--ink-primary)]">
                        <EInkIcon icon={entry.checked ? CheckSquare : Square} size="sm" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`ink-book text-sm leading-relaxed ${
                            entry.checked
                              ? "text-[var(--ink-muted)] line-through"
                              : "text-[var(--ink-primary)]"
                          }`}
                        >
                          {isZh ? entry.text.zh : entry.text.en}
                        </p>
                      </div>
                    </button>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="ink-mono text-[10px] text-[var(--ink-muted)]">
                        {entry.time}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeNote(entry.id)}
                        aria-label={isZh ? "删除笔记" : "Delete note"}
                        className="inline-flex cursor-pointer items-center p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                      >
                        <EInkIcon icon={Trash2} size="xs" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Inline Add Note Form */}
              <form
                onSubmit={handleAddNote}
                style={{
                  borderColor: "var(--ink-border)",
                  backgroundColor: "var(--ink-page)",
                }}
                className="mt-6 flex flex-col gap-2 border-[1.5px] p-3 sm:flex-row sm:items-center"
              >
                <input
                  type="text"
                  value={draftInput}
                  onChange={(e) => setDraftInput(e.target.value)}
                  placeholder={
                    isZh
                      ? "在当前纸页写下一条新笔记或待办事项..."
                      : "Write a new line or task onto this paper sheet..."
                  }
                  style={{
                    color: "var(--ink-primary)",
                    backgroundColor: "transparent",
                  }}
                  className="min-w-0 flex-1 px-2 py-1.5 text-sm outline-none placeholder:text-[var(--ink-muted)]"
                />
                <EInkButton type="submit" variant="ink" size="sm">
                  <EInkIcon icon={Plus} size="xs" />
                  <span>{isZh ? "落笔记录" : "Ink Entry"}</span>
                </EInkButton>
              </form>
            </div>
          </div>
        </div>
      </EInkRefreshSurface>
    </div>
  );
}
