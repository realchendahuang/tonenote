import { Code2, PenTool, RotateCcw, Sliders } from "lucide-react";
import * as React from "react";
import {
  NxtBadge,
  NxtButton,
  NxtIcon,
  NxtModePicker,
  NxtTabs,
  NxtToggle,
  NxtWindow,
  nxtModeClass,
  type NxtLocale,
  type NxtModeId,
} from "../primitives";

export default function NextStepPostScriptLab({ locale = "zh" }: { locale?: NxtLocale }) {
  const isZh = locale === "zh";
  const [mode, setMode] = React.useState<NxtModeId>("mono");
  const [sourceTab, setSourceTab] = React.useState<"ps" | "objc">("ps");
  const [angle, setAngle] = React.useState<number>(18);
  const [scalePct, setScalePct] = React.useState<number>(100);
  const [showGrid, setShowGrid] = React.useState<boolean>(true);
  const [showSerifProof, setShowSerifProof] = React.useState<boolean>(true);

  const scaleFactor = (scalePct / 100).toFixed(2);

  const postscriptLines = [
    "%!PS-Adobe-2.0 · Display PostScript 92 DPI",
    "gsave",
    `  140 100 translate`,
    `  ${angle} rotate`,
    `  ${scaleFactor} ${scaleFactor} scale`,
    "  0.0 setgray  % Pure Architectural Black",
    "  -44 -44 88 88 rectstroke",
    "  0.54 setgray % MegaPixel Mid-Gray #8A8A8A",
    "  -28 -28 56 56 rectfill",
    "  /Helvetica-Bold findfont 14 scalefont setfont",
    "  -20 -4 moveto (DPS) show",
    "grestore",
  ];

  const objcLines = [
    "// MonolithCanvasView.m — Objective-C AppKit",
    "#import <appkit/appkit.h>",
    "",
    "@implementation MonolithCanvasView",
    "- (id)drawSelf:(const NXRect *)rects :(int)count {",
    `  PStranslate(140.0, 100.0);`,
    `  PSrotate(${angle}.0);`,
    `  PSscale(${scaleFactor}, ${scaleFactor});`,
    "  PSsetgray(NX_BLACK);",
    "  NXFrameRect(&cubeFrame);",
    "  return self;",
    "}",
    "@end",
  ];

  return (
    <div className={`nxt-root ${nxtModeClass(mode)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--nxt-border-strong)] pb-4">
          <div className="min-w-0 space-y-1.5">
            <NxtBadge tone="cobalt">DISPLAY POSTSCRIPT · INTERFACE BUILDER</NxtBadge>
            <h1 className="text-2xl font-bold tracking-[-0.02em] text-[var(--nxt-ink)]">
              {isZh
                ? "Display PostScript 矢量画布与 NIB 构造台"
                : "Display PostScript & NIB Builder"}
            </h1>
          </div>
          <NxtModePicker value={mode} onChange={setMode} locale={locale} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Columns: Live Display PostScript Coordinate Canvas */}
          <div className="min-w-0 lg:col-span-7">
            <NxtWindow
              title="Preview.app — MonolithSpecimen.ps"
              statusText={`CTM: rotate(${angle}°) scale(${scaleFactor}) · 400 DPI Print Parity`}
            >
              <div className="space-y-4">
                <div className="nxt-bevel-sunken relative overflow-hidden bg-[var(--nxt-bg-card)] p-4">
                  <svg
                    viewBox="0 0 280 200"
                    className="mx-auto h-56 w-full max-w-[460px]"
                    role="img"
                    aria-label={
                      isZh
                        ? "Display PostScript 矢量坐标系预览"
                        : "Display PostScript vector coordinate preview"
                    }
                  >
                    {/* Optional 20pt PostScript Coordinate Grid */}
                    {showGrid ? (
                      <g stroke="var(--nxt-border-faint)" strokeWidth="0.75">
                        {[40, 80, 120, 160, 200, 240].map((x) => (
                          <line key={`vx-${x}`} x1={x} y1="10" x2={x} y2="190" />
                        ))}
                        {[40, 80, 120, 160].map((y) => (
                          <line key={`hy-${y}`} x1="10" y1={y} x2="270" y2={y} />
                        ))}
                      </g>
                    ) : null}

                    {/* Principal Axes */}
                    <line
                      x1="140"
                      y1="12"
                      x2="140"
                      y2="188"
                      stroke="var(--nxt-accent)"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />
                    <line
                      x1="12"
                      y1="100"
                      x2="268"
                      y2="100"
                      stroke="var(--nxt-accent)"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />

                    {/* Transformed PostScript Architectural Cube Matrix */}
                    <g
                      style={{
                        transformOrigin: "140px 100px",
                        transform: `rotate(${angle}deg) scale(${scaleFactor})`,
                      }}
                      className="nxt-transition"
                    >
                      <rect
                        x="96"
                        y="56"
                        width="88"
                        height="88"
                        fill="var(--nxt-bg-surface)"
                        stroke="var(--nxt-ink)"
                        strokeWidth="2"
                      />
                      <rect
                        x="112"
                        y="72"
                        width="56"
                        height="56"
                        fill="var(--nxt-gray-mid)"
                        stroke="var(--nxt-ink)"
                        strokeWidth="1.5"
                      />
                      <polygon
                        points="140,78 160,89 160,111 140,122 120,111 120,89"
                        fill="var(--nxt-titlebar-bg)"
                        stroke="var(--nxt-titlebar-ink)"
                        strokeWidth="1.2"
                      />
                      <text
                        x="140"
                        y="104"
                        textAnchor="middle"
                        fill="var(--nxt-titlebar-ink)"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="monospace"
                      >
                        DPS
                      </text>
                    </g>
                  </svg>
                </div>

                {showSerifProof ? (
                  <div className="nxt-bevel-sunken space-y-1.5 p-3.5">
                    <div className="nxt-mono text-[10px] font-bold tracking-[0.08em] text-[var(--nxt-ink-muted)]">
                      WYSIWYG LASER PROOF · SOURCE SERIF 4
                    </div>
                    <p className="nxt-serif text-base leading-relaxed text-[var(--nxt-ink)]">
                      {isZh
                        ? "「屏幕所见与 400 DPI 激光印张共享同一套 PostScript 贝塞尔曲线方程。」"
                        : "“What renders on the 1120×832 MegaPixel CRT executes the exact same Bezier imaging equations as the 400 DPI laser printer.”"}
                    </p>
                  </div>
                ) : null}

                {/* Interactive Matrix Sliders */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="nxt-bevel-raised block space-y-1.5 p-3">
                    <div className="nxt-mono flex justify-between text-xs font-bold text-[var(--nxt-ink)]">
                      <span>{isZh ? "旋转角度 (rotate)" : "CTM Rotation"}</span>
                      <span className="text-[var(--nxt-accent-text)]">{angle}°</span>
                    </div>
                    <input
                      type="range"
                      min={-90}
                      max={90}
                      value={angle}
                      onChange={(e) => setAngle(Number(e.target.value))}
                      className="w-full cursor-pointer accent-[var(--nxt-accent-fill)]"
                    />
                  </label>
                  <label className="nxt-bevel-raised block space-y-1.5 p-3">
                    <div className="nxt-mono flex justify-between text-xs font-bold text-[var(--nxt-ink)]">
                      <span>{isZh ? "缩放比例 (scale)" : "CTM Scale"}</span>
                      <span className="text-[var(--nxt-accent-text)]">{scalePct}%</span>
                    </div>
                    <input
                      type="range"
                      min={60}
                      max={140}
                      value={scalePct}
                      onChange={(e) => setScalePct(Number(e.target.value))}
                      className="w-full cursor-pointer accent-[var(--nxt-accent-fill)]"
                    />
                  </label>
                </div>
              </div>
            </NxtWindow>
          </div>

          {/* Right 5 Columns: Interface Builder Inspector & Live Code Buffer */}
          <div className="min-w-0 lg:col-span-5">
            <NxtWindow
              title={
                isZh ? "Interface Builder · 源码与属性" : "Interface Builder · Source & Palette"
              }
              statusText={sourceTab === "ps" ? "MonolithSpecimen.ps" : "MonolithCanvasView.m"}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <NxtTabs
                    value={sourceTab}
                    onChange={setSourceTab}
                    ariaLabel={isZh ? "源码切换" : "Source buffer"}
                    items={[
                      { id: "ps", label: "PostScript .ps" },
                      { id: "objc", label: "Objective-C .m" },
                    ]}
                  />
                  <NxtButton
                    size="sm"
                    variant="bevel"
                    onClick={() => {
                      setAngle(18);
                      setScalePct(100);
                      setShowGrid(true);
                      setShowSerifProof(true);
                    }}
                  >
                    <NxtIcon icon={RotateCcw} size="xs" />
                    {isZh ? "归零" : "Reset"}
                  </NxtButton>
                </div>

                <div className="nxt-bevel-sunken overflow-x-auto bg-[var(--nxt-bg-card)] p-3.5">
                  <div className="mb-2 flex items-center gap-1.5 border-b border-[var(--nxt-border-faint)] pb-2 text-xs font-bold text-[var(--nxt-ink-muted)]">
                    <NxtIcon icon={sourceTab === "ps" ? PenTool : Code2} size="xs" />
                    <span className="nxt-mono">
                      {sourceTab === "ps" ? "Display PostScript Stream" : "AppKit Objective-C"}
                    </span>
                  </div>
                  <ol className="nxt-mono min-w-[300px] space-y-1 text-xs">
                    {(sourceTab === "ps" ? postscriptLines : objcLines).map((line, idx) => (
                      <li key={`${sourceTab}-${idx}-${line}`} className="flex gap-3">
                        <span className="w-5 shrink-0 text-right text-[var(--nxt-ink-muted)]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={
                            line.startsWith("%") || line.startsWith("//")
                              ? "text-[var(--nxt-ink-muted)]"
                              : line.includes("rotate") || line.includes("scale")
                                ? "font-bold text-[var(--nxt-accent-text)]"
                                : "text-[var(--nxt-ink)]"
                          }
                        >
                          {line || " "}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--nxt-ink)]">
                    <NxtIcon icon={Sliders} size="xs" />
                    <span>{isZh ? "画布图层选项" : "Canvas Layer Switches"}</span>
                  </div>
                  <NxtToggle
                    checked={showGrid}
                    onChange={setShowGrid}
                    label={isZh ? "显示 20pt PostScript 坐标格" : "Show 20pt PostScript Grid"}
                  />
                  <NxtToggle
                    checked={showSerifProof}
                    onChange={setShowSerifProof}
                    label={isZh ? "显示激光印张衬线样张" : "Show Laser Serif Proof"}
                  />
                </div>
              </div>
            </NxtWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
