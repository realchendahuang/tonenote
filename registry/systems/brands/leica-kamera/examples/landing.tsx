import { Aperture, ArrowUpRight, Camera, Eye, Focus, Layers, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  LcaBadge,
  LcaBanner,
  LcaButton,
  LcaPanel,
  OptikonMark,
  type FocalFrameMm,
} from "../primitives";

type NavDomain = "cameras" | "lenses" | "world" | "galleries" | "akademie";
type ApertureStop = "f/1.4" | "f/2" | "f/2.8" | "f/4" | "f/8" | "f/16";
type PlateTone = "monochrom" | "color";

interface LensPreset {
  mm: FocalFrameMm;
  pairLabel: string;
  engraving: string;
  minAperture: ApertureStop;
  minFocus: string;
  elements: string;
  weight: string;
  frameInset: { x: number; y: number; w: number; h: number };
  mtfSagittal: number[];
  mtfTangential: number[];
  descZh: string;
  descEn: string;
}

const APERTURE_STOPS: {
  stop: ApertureStop;
  shutter: string;
  irisRadius: number;
  dofM: string;
  mtfBonus: number;
}[] = [
  { stop: "f/1.4", shutter: "1/4000s", irisRadius: 27, dofM: "0.08 m", mtfBonus: 0 },
  { stop: "f/2", shutter: "1/2000s", irisRadius: 23, dofM: "0.12 m", mtfBonus: 3 },
  { stop: "f/2.8", shutter: "1/1000s", irisRadius: 19, dofM: "0.17 m", mtfBonus: 6 },
  { stop: "f/4", shutter: "1/500s", irisRadius: 15, dofM: "0.26 m", mtfBonus: 8 },
  { stop: "f/8", shutter: "1/125s", irisRadius: 10, dofM: "0.64 m", mtfBonus: 9 },
  { stop: "f/16", shutter: "1/30s", irisRadius: 6, dofM: "1.95 m", mtfBonus: 5 },
];

const LENS_PRESETS: LensPreset[] = [
  {
    mm: "28",
    pairLabel: "28 / 90 mm",
    engraving: "ELMARIT-M 1:2.8/28 ASPH.",
    minAperture: "f/2.8",
    minFocus: "0.7 m",
    elements: "8 Elements / 6 Groups",
    weight: "175 g",
    frameInset: { x: 18, y: 14, w: 324, h: 192 },
    mtfSagittal: [96, 95, 93, 90, 86, 81, 75],
    mtfTangential: [96, 94, 90, 86, 80, 74, 67],
    descZh: "紧凑街头广角结构，近零几何畸变与高边缘反差，清晰容纳宏阔建筑纵深。",
    descEn:
      "Compact documentary wide-angle with near-zero distortion and crisp edge acuity for architectural street frames.",
  },
  {
    mm: "35",
    pairLabel: "35 / 135 mm",
    engraving: "SUMMILUX-M 1:1.4/35 ASPH.",
    minAperture: "f/1.4",
    minFocus: "0.4 m",
    elements: "9 Elements / 5 Groups",
    weight: "338 g",
    frameInset: { x: 40, y: 26, w: 280, h: 168 },
    mtfSagittal: [97, 96, 94, 91, 88, 84, 79],
    mtfTangential: [97, 95, 92, 88, 83, 78, 72],
    descZh: "经典纪实人文焦段，双凸轮近摄延伸至 0.4 米，全开即具凌厉焦内微反差。",
    descEn:
      "Canonical reportage focal length with 0.4 m dual-cam close focus and biting wide-open optical acuity.",
  },
  {
    mm: "50",
    pairLabel: "50 / 75 mm",
    engraving: "SUMMILUX-M 1:1.4/50 ASPH.",
    minAperture: "f/1.4",
    minFocus: "0.45 m",
    elements: "8 Elements / 5 Groups",
    weight: "337 g",
    frameInset: { x: 74, y: 42, w: 212, h: 136 },
    mtfSagittal: [98, 97, 95, 93, 90, 86, 82],
    mtfTangential: [98, 96, 93, 90, 86, 81, 76],
    descZh: "韦茨拉尔标准参考镜头，11 片光圈叶片缔造细腻银盐焦外与高宽容度过渡。",
    descEn:
      "Wetzlar standard reference prime with 11 aperture blades sculpted for organic silver-gelatin bokeh.",
  },
  {
    mm: "90",
    pairLabel: "28 / 90 mm",
    engraving: "APO-SUMMICRON-M 1:2/90 ASPH.",
    minAperture: "f/2",
    minFocus: "1.0 m",
    elements: "5 Elements / 5 Groups",
    weight: "500 g",
    frameInset: { x: 118, y: 62, w: 124, h: 96 },
    mtfSagittal: [99, 98, 97, 95, 93, 90, 87],
    mtfTangential: [99, 98, 96, 94, 91, 88, 84],
    descZh: "复消色差中长焦肖像镜组，几乎完全消除轴向色散，空间压缩凝练克制。",
    descEn:
      "Apochromatic portrait short-telephoto eliminating axial chromatic aberration with poised spatial compression.",
  },
];

function RangefinderInteractiveSvg({
  preset,
  apertureStop,
  shutter,
  tone,
  isZh,
}: {
  preset: LensPreset;
  apertureStop: ApertureStop;
  shutter: string;
  tone: PlateTone;
  isZh: boolean;
}) {
  const { x, y, w, h } = preset.frameInset;
  const corner = 20;
  const isMono = tone === "monochrom";

  // Subtle scene depth clarity cue driven by aperture
  const bgOpacity =
    apertureStop === "f/1.4"
      ? 0.22
      : apertureStop === "f/2"
        ? 0.3
        : apertureStop === "f/2.8"
          ? 0.42
          : apertureStop === "f/4"
            ? 0.54
            : 0.72;

  return (
    <svg
      viewBox="0 0 360 248"
      className="h-auto w-full select-none"
      role="img"
      aria-label={
        isZh
          ? `旁轴光学取景器 ${preset.mm}mm 亮线框线与 ${apertureStop} 光圈预览`
          : `Optical rangefinder ${preset.mm}mm brightline frameline at ${apertureStop}`
      }
    >
      <defs>
        <linearGradient id="lca-sky-tone" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={isMono ? "#161616" : "#18222c"} />
          <stop offset="65%" stopColor={isMono ? "#262624" : "#3a342c"} />
          <stop offset="100%" stopColor={isMono ? "#121211" : "#1a1816"} />
        </linearGradient>
        <radialGradient id="lca-sun-glow" cx="72%" cy="32%" r="48%">
          <stop
            offset="0%"
            stopColor={isMono ? "rgba(255,255,255,0.24)" : "rgba(235,184,116,0.34)"}
          />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>

      {/* Outer optical glass chamber */}
      <rect
        x="1"
        y="1"
        width="358"
        height="246"
        rx="4"
        fill="#080808"
        stroke="#2f2f2c"
        strokeWidth="1.2"
      />
      <rect x="8" y="8" width="344" height="204" rx="2" fill="url(#lca-sky-tone)" />
      <rect x="8" y="8" width="344" height="204" rx="2" fill="url(#lca-sun-glow)" />

      {/* Architectural Wetzlar gallery colonnade inside finder */}
      <g opacity={bgOpacity}>
        <line
          x1="8"
          y1="154"
          x2="352"
          y2="154"
          stroke={isMono ? "#c9c6be" : "#d8c3a5"}
          strokeWidth="0.9"
        />
        {/* Distant gallery facade arches */}
        {[34, 78, 122, 232, 276, 316].map((px) => (
          <rect
            key={px}
            x={px}
            y="84"
            width="16"
            height="70"
            fill={isMono ? "#353533" : "#443d36"}
            stroke={isMono ? "#6a6860" : "#7c6b58"}
            strokeWidth="0.6"
          />
        ))}
        {/* Sunlit diagonal cornice */}
        <polygon
          points="8,154 114,52 248,52 352,154"
          fill="none"
          stroke={isMono ? "rgba(255,255,255,0.16)" : "rgba(235,188,128,0.2)"}
          strokeWidth="0.8"
        />
      </g>

      {/* Subject silhouette in focal plane (remains razor crisp at all apertures) */}
      <g>
        <path
          d="M150 154 L150 92 L210 92 L210 154 Z"
          fill={isMono ? "#1b1b1a" : "#222428"}
          stroke={isMono ? "#d8d5cd" : "#e6c373"}
          strokeWidth="1"
        />
        <line
          x1="164"
          y1="92"
          x2="164"
          y2="154"
          stroke={isMono ? "rgba(255,255,255,0.28)" : "rgba(230,195,115,0.35)"}
          strokeWidth="0.8"
        />
        <line
          x1="196"
          y1="92"
          x2="196"
          y2="154"
          stroke={isMono ? "rgba(255,255,255,0.28)" : "rgba(230,195,115,0.35)"}
          strokeWidth="0.8"
        />
        {/* Diagonal sunlit reflection on pavement */}
        <polygon
          points="150,154 210,154 238,208 122,208"
          fill={isMono ? "rgba(255,255,255,0.08)" : "rgba(232,176,108,0.12)"}
        />
      </g>

      {/* Dimmed reference outer 28mm boundary */}
      <g stroke="rgba(255,255,255,0.18)" strokeWidth="0.9" fill="none">
        <path d="M18 30 L18 14 L34 14" />
        <path d="M326 14 L342 14 L342 30" />
        <path d="M18 190 L18 206 L34 206" />
        <path d="M326 206 L342 206 L342 190" />
      </g>

      {/* Active Dynamic M-System Bright-Line Frameline */}
      <g stroke="#ffffff" strokeWidth="2" fill="none">
        <path d={`M${x} ${y + corner} L${x} ${y} L${x + corner} ${y}`} />
        <path d={`M${x + w - corner} ${y} L${x + w} ${y} L${x + w} ${y + corner}`} />
        <path d={`M${x} ${y + h - corner} L${x} ${y + h} L${x + corner} ${y + h}`} />
        <path d={`M${x + w - corner} ${y + h} L${x + w} ${y + h} L${x + w} ${y + h - corner}`} />
        {/* Top & bottom center alignment ticks */}
        <line x1={x + w / 2 - 8} y1={y} x2={x + w / 2 + 8} y2={y} strokeWidth="1.2" />
        <line x1={x + w / 2 - 8} y1={y + h} x2={x + w / 2 + 8} y2={y + h} strokeWidth="1.2" />
      </g>

      {/* Active focal length & coupled pair engraving inside bright-line */}
      <text
        x={x + 8}
        y={y + 16}
        fill="#ffffff"
        fontSize="9"
        fontFamily="monospace"
        fontWeight="700"
      >
        {preset.mm}mm
      </text>
      <text
        x={x + w - 8}
        y={y + 16}
        textAnchor="end"
        fill="#e6c373"
        fontSize="8"
        fontFamily="monospace"
      >
        {isMono ? "MONOCHROM" : "CHROME"}
      </text>

      {/* Central coupled split-image rangefinder focusing patch */}
      <rect
        x="160"
        y="97"
        width="40"
        height="26"
        rx="1.5"
        fill="rgba(255,255,255,0.1)"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1"
      />
      <line x1="180" y1="97" x2="180" y2="123" stroke="rgba(255,255,255,0.3)" strokeWidth="0.7" />
      <circle cx="180" cy="110" r="2.6" fill="#f03e52" />

      {/* Bottom illuminated M-System LED exposure telemetry bar */}
      <rect x="8" y="216" width="344" height="24" rx="2" fill="#0d0d0d" />
      <text x="18" y="232" fill="#f03e52" fontSize="9.5" fontFamily="monospace" fontWeight="700">
        ▶ ● ◀
      </text>
      <text x="72" y="232" fill="#ffffff" fontSize="9.5" fontFamily="monospace" fontWeight="600">
        {apertureStop} · {shutter}
      </text>
      <text x="198" y="232" fill="#e6c373" fontSize="9" fontFamily="monospace">
        {preset.pairLabel}
      </text>
      <text x="342" y="232" textAnchor="end" fill="#a8a59d" fontSize="9" fontFamily="monospace">
        ISO 100
      </text>
    </svg>
  );
}

function ApertureBladesSvg({
  irisRadius,
  stopLabel,
  dofM,
}: {
  irisRadius: number;
  stopLabel: ApertureStop;
  dofM: string;
}) {
  const blades = 11;
  const cx = 56;
  const cy = 56;
  const outerR = 44;

  const bladeLines = Array.from({ length: blades }, (_, idx) => {
    const a1 = ((idx * 360) / blades) * (Math.PI / 180);
    const a2 = (((idx + 2.4) * 360) / blades) * (Math.PI / 180);
    const x1 = cx + Math.cos(a1) * irisRadius;
    const y1 = cy + Math.sin(a1) * irisRadius;
    const x2 = cx + Math.cos(a2) * outerR;
    const y2 = cy + Math.sin(a2) * outerR;
    return { x1, y1, x2, y2 };
  });

  const polygonPoints = Array.from({ length: blades }, (_, idx) => {
    const a = ((idx * 360) / blades) * (Math.PI / 180);
    return `${(cx + Math.cos(a) * irisRadius).toFixed(1)},${(cy + Math.sin(a) * irisRadius).toFixed(1)}`;
  }).join(" ");

  return (
    <div className="flex items-center gap-3.5">
      <svg viewBox="0 0 112 112" className="h-[88px] w-[88px] shrink-0" aria-hidden="true">
        <circle cx={cx} cy={cy} r="50" fill="#0d0d0d" stroke="#3c3c39" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r={outerR} fill="#181818" stroke="#575651" strokeWidth="1" />
        {bladeLines.map((b, idx) => (
          <line
            key={idx}
            x1={b.x1}
            y1={b.y1}
            x2={b.x2}
            y2={b.y2}
            stroke="#a8a59d"
            strokeWidth="1.2"
          />
        ))}
        <polygon points={polygonPoints} fill="#050505" stroke="#f5f3ee" strokeWidth="1.3" />
        <circle cx={cx} cy={cy} r="2" fill="#f03e52" />
      </svg>

      <div className="min-w-0 space-y-1">
        <div className="lca-engraved text-[#a8a59d]">11-BLADE IRIS</div>
        <div
          style={{ fontFamily: "var(--lca-font-mono)" }}
          className="lca-tabular text-lg font-bold text-[#f5f3ee]"
        >
          {stopLabel}
        </div>
        <div
          style={{ fontFamily: "var(--lca-font-mono)" }}
          className="lca-tabular text-[11px] text-[#e6c373]"
        >
          DoF @ 2.0m: {dofM}
        </div>
      </div>
    </div>
  );
}

function mtfYFromPct(pct: number) {
  return 120 - (pct / 100) * 100;
}

function OpticalMtfCurveSvg({
  preset,
  mtfBonus,
  apertureStop,
  isZh,
}: {
  preset: LensPreset;
  mtfBonus: number;
  apertureStop: ApertureStop;
  isZh: boolean;
}) {
  const xCoords = [32, 74, 116, 158, 200, 242, 284];
  const clamp = (v: number) => Math.min(99, Math.max(40, v + mtfBonus));

  const sagPoints = preset.mtfSagittal
    .map((val, i) => `${xCoords[i]},${mtfYFromPct(clamp(val)).toFixed(1)}`)
    .join(" ");
  const tanPoints = preset.mtfTangential
    .map((val, i) => `${xCoords[i]},${mtfYFromPct(clamp(val)).toFixed(1)}`)
    .join(" ");

  // 40 lp/mm finer resolution secondary curve
  const sag40Points = preset.mtfSagittal
    .map((val, i) => `${xCoords[i]},${mtfYFromPct(clamp(val - 14)).toFixed(1)}`)
    .join(" ");
  const tan40Points = preset.mtfTangential
    .map((val, i) => `${xCoords[i]},${mtfYFromPct(clamp(val - 19)).toFixed(1)}`)
    .join(" ");

  return (
    <svg
      viewBox="0 0 310 150"
      className="h-auto w-full"
      role="img"
      aria-label={
        isZh
          ? `${preset.engraving} 在 ${apertureStop} 下的 MTF 光学调制传递函数曲线`
          : `MTF optical resolution curve for ${preset.engraving} at ${apertureStop}`
      }
    >
      {/* Grid lines */}
      {[20, 45, 70, 95, 120].map((gy, idx) => (
        <g key={gy}>
          <line x1="32" y1={gy} x2="288" y2={gy} stroke="var(--lca-hairline)" strokeWidth="0.9" />
          <text
            x="26"
            y={gy + 3}
            textAnchor="end"
            fill="var(--lca-ink-muted)"
            fontSize="8"
            fontFamily="monospace"
          >
            {100 - idx * 25}%
          </text>
        </g>
      ))}
      {xCoords.map((gx, idx) => (
        <g key={gx}>
          <line
            x1={gx}
            y1="20"
            x2={gx}
            y2="120"
            stroke="var(--lca-hairline)"
            strokeWidth="0.6"
            strokeDasharray="2 2"
          />
          <text
            x={gx}
            y="134"
            textAnchor="middle"
            fill="var(--lca-ink-muted)"
            fontSize="7.5"
            fontFamily="monospace"
          >
            {(idx * 3.6).toFixed(idx === 0 ? 0 : 1)}
          </text>
        </g>
      ))}

      {/* 10 lp/mm curves (Primary Crimson) */}
      <polyline fill="none" stroke="var(--lca-primary)" strokeWidth="2" points={sagPoints} />
      <polyline
        fill="none"
        stroke="var(--lca-primary)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
        points={tanPoints}
      />

      {/* 40 lp/mm curves (Ink Secondary) */}
      <polyline fill="none" stroke="var(--lca-ink)" strokeWidth="1.6" points={sag40Points} />
      <polyline
        fill="none"
        stroke="var(--lca-ink-muted)"
        strokeWidth="1.3"
        strokeDasharray="3 3"
        points={tan40Points}
      />

      {/* Axis caption */}
      <text
        x="160"
        y="146"
        textAnchor="middle"
        fill="var(--lca-ink-muted)"
        fontSize="7.5"
        fontFamily="monospace"
      >
        {isZh
          ? "像高 (mm · 中心至全画幅边缘 21.6mm)"
          : "IMAGE HEIGHT (mm · CENTER TO 21.6mm CORNER)"}
      </text>
    </svg>
  );
}

export default function LeicaKameraLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState<NavDomain>("cameras");
  const [focalMm, setFocalMm] = React.useState<FocalFrameMm>("50");
  const [apertureStop, setApertureStop] = React.useState<ApertureStop>("f/1.4");
  const [plateTone, setPlateTone] = React.useState<PlateTone>("monochrom");
  const [bookingSent, setBookingSent] = React.useState(false);

  const activeLens = LENS_PRESETS.find((l) => l.mm === focalMm) ?? LENS_PRESETS[2];
  const activeAperture = APERTURE_STOPS.find((a) => a.stop === apertureStop) ?? APERTURE_STOPS[0];

  const navItems: { id: NavDomain; zh: string; en: string }[] = [
    { id: "cameras", zh: "相机", en: "Cameras" },
    { id: "lenses", zh: "镜头", en: "Lenses" },
    { id: "world", zh: "徕卡世界", en: "Leica World" },
    { id: "galleries", zh: "画廊", en: "Galleries" },
    { id: "akademie", zh: "学院", en: "Akademie" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--lca-bg)",
        color: "var(--lca-ink)",
        fontFamily: "var(--lca-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      {/* Minimalist leica-camera.com Top Navigation */}
      <header
        style={{
          backgroundColor: "var(--lca-surface)",
          borderColor: "var(--lca-hairline)",
        }}
        className="sticky top-0 z-20 border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <OptikonMark className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <div className="lca-engraved truncate text-[var(--lca-ink-muted)]">
                WETZLAR · EST. 1914
              </div>
              <div className="truncate text-sm font-semibold text-[var(--lca-ink)]">
                {isZh ? "韦茨拉尔光学画廊" : "Wetzlar Optical House"}
              </div>
            </div>
          </div>

          <nav
            aria-label={isZh ? "主导航" : "Primary navigation"}
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  style={{
                    color: active ? "var(--lca-ink)" : "var(--lca-ink-muted)",
                    borderColor: active ? "var(--lca-primary)" : "transparent",
                  }}
                  className="lca-ctrl lca-focus cursor-pointer border-b-2 px-3 py-1.5 text-xs font-medium tracking-[0.04em]"
                >
                  {isZh ? item.zh : item.en}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LcaButton variant="primary" size="sm" onClick={() => setBookingSent((v) => !v)}>
              {bookingSent
                ? isZh
                  ? "已登记试拍"
                  : "Viewing Booked"
                : isZh
                  ? "预约画廊试拍"
                  : "Book Viewing"}
            </LcaButton>
          </div>
        </div>

        {/* Mobile nav links */}
        <div
          style={{ borderColor: "var(--lca-hairline)" }}
          className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t pt-2 md:hidden"
        >
          {navItems.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                style={{
                  backgroundColor: active ? "var(--lca-primary)" : "var(--lca-recessed)",
                  color: active ? "var(--lca-on-primary)" : "var(--lca-ink-secondary)",
                  borderRadius: "var(--lca-radius-xs)",
                }}
                className="cursor-pointer px-2.5 py-1 text-[11px] font-medium"
              >
                {isZh ? item.zh : item.en}
              </button>
            );
          })}
        </div>
      </header>

      {/* Full-Bleed Dark Gallery Optical Hero */}
      <section
        style={{
          backgroundColor: "var(--lca-hud)",
          borderColor: "var(--lca-hud-grid)",
          color: "var(--lca-hud-ink)",
        }}
        className="border-b px-4 py-8 sm:px-6 sm:py-10"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Optical Narrative & Tactile Controls */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#3c3c39] bg-[#1a1a1a] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#f5f3ee]">
                <span className="h-2 w-2 rounded-full bg-[#f03e52]" />
                M-SYSTEM · 60MP BSI
              </span>
              <span className="rounded-[2px] border border-[#3c3c39] bg-[#161616] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#e6c373]">
                6-BIT CODED
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="lca-engraved text-[#ff7080]">
                {isZh ? "纯粹光学减法 · 决定性瞬间" : "DAS WESENTLICHE · THE ESSENTIAL"}
              </div>
              <h1
                style={{ fontFamily: "var(--lca-font-serif)" }}
                className="text-3xl leading-[1.1] font-medium tracking-[-0.02em] text-[#f5f3ee] sm:text-4xl"
              >
                {isZh ? "M11 旁轴取景与光学精研" : "M11 Rangefinder & Optical Craft"}
              </h1>
              <div
                style={{ fontFamily: "var(--lca-font-mono)" }}
                className="text-xs font-semibold tracking-[0.08em] text-[#e6c373]"
              >
                {activeLens.engraving}
              </div>
              <p className="text-sm leading-relaxed text-[#c9c6be]">
                {isZh ? activeLens.descZh : activeLens.descEn}
              </p>
            </div>

            {/* 1. Interactive Brightline Frameline Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="lca-engraved text-[#a8a59d]">
                  {isZh ? "旁轴取景框线拨杆" : "FRAMELINE PREVIEW LEVER"}
                </span>
                <span className="font-mono text-[10px] text-[#e6c373]">{activeLens.pairLabel}</span>
              </div>
              <div
                className="grid grid-cols-4 gap-1.5 rounded-[4px] border border-[#2c2c2a] bg-[#161615] p-1"
                role="tablist"
                aria-label={isZh ? "选择焦段框线" : "Select rangefinder frameline"}
              >
                {LENS_PRESETS.map((preset) => {
                  const active = preset.mm === focalMm;
                  return (
                    <button
                      key={preset.mm}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFocalMm(preset.mm)}
                      style={{ fontFamily: "var(--lca-font-mono)" }}
                      className={`lca-ctrl lca-tabular cursor-pointer rounded-[2px] py-1.5 text-xs font-semibold ${
                        active ? "bg-[#f03e52] text-[#0f0204]" : "text-[#c9c6be] hover:bg-[#242423]"
                      }`}
                    >
                      {preset.mm}mm
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Interactive Aperture Stop Ring + Monochrom/Color Switch */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="lca-engraved text-[#a8a59d]">
                  {isZh ? "镜头光圈档位环" : "APERTURE DETENT RING"}
                </span>
                <div className="inline-flex rounded-[3px] border border-[#2f2f2d] bg-[#151514] p-0.5">
                  {(["monochrom", "color"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setPlateTone(t)}
                      className={`cursor-pointer rounded-[2px] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                        plateTone === t ? "bg-[#f5f3ee] text-[#101010]" : "text-[#a8a59d]"
                      }`}
                    >
                      {t === "monochrom" ? (isZh ? "黑白" : "B&W") : isZh ? "彩色" : "COLOR"}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                {APERTURE_STOPS.map((item) => {
                  const active = item.stop === apertureStop;
                  return (
                    <button
                      key={item.stop}
                      type="button"
                      onClick={() => setApertureStop(item.stop)}
                      style={{ fontFamily: "var(--lca-font-mono)" }}
                      className={`lca-ctrl lca-tabular cursor-pointer rounded-[3px] border py-1.5 text-xs font-semibold ${
                        active
                          ? "border-[#f5f3ee] bg-[#f5f3ee] text-[#101010]"
                          : "border-[#2e2e2c] bg-[#161615] text-[#c9c6be]"
                      }`}
                    >
                      {item.stop}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live 11-Blade Aperture Iris Readout */}
            <div className="rounded-[4px] border border-[#2c2c2a] bg-[#141413] p-3.5">
              <ApertureBladesSvg
                irisRadius={activeAperture.irisRadius}
                stopLabel={activeAperture.stop}
                dofM={activeAperture.dofM}
              />
            </div>
          </div>

          {/* Right Live Rangefinder Viewfinder SVG + Barrel Telemetry */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-7">
            <RangefinderInteractiveSvg
              preset={activeLens}
              apertureStop={activeAperture.stop}
              shutter={activeAperture.shutter}
              tone={plateTone}
              isZh={isZh}
            />

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: isZh ? "光学结构" : "FORMULA", val: activeLens.elements.split(" / ")[0] },
                { label: isZh ? "最近对焦" : "CLOSE FOCUS", val: activeLens.minFocus },
                { label: isZh ? "快门联动" : "SHUTTER", val: activeAperture.shutter },
                { label: isZh ? "镜身净重" : "MASS", val: activeLens.weight },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-[4px] border border-[#2c2c2a] bg-[#141413] px-3 py-2.5"
                >
                  <div className="lca-engraved text-[#a8a59d]">{spec.label}</div>
                  <div
                    style={{ fontFamily: "var(--lca-font-mono)" }}
                    className="lca-tabular mt-1 text-xs font-bold text-[#f5f3ee] sm:text-sm"
                  >
                    {spec.val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        {/* Optical MTF Resolution Curve + Wetzlar System Lineup */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <LcaPanel
            className="min-w-0 lg:col-span-6"
            engravedLabel={`01 · OPTICAL MTF CURVE · ${activeLens.mm}MM @ ${activeAperture.stop}`}
            header={
              <span className="inline-flex items-center gap-2">
                <Aperture size={14} style={{ color: "var(--lca-primary-ink)" }} />
                <span>
                  {isZh ? "光学调制传递函数（MTF 分辨率曲线）" : "Optical MTF Resolution Chart"}
                </span>
              </span>
            }
          >
            <div className="space-y-3">
              <OpticalMtfCurveSvg
                preset={activeLens}
                mtfBonus={activeAperture.mtfBonus}
                apertureStop={activeAperture.stop}
                isZh={isZh}
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--lca-hairline)] pt-2.5 font-mono text-[10px] text-[var(--lca-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 bg-[var(--lca-primary)]" />
                  10 lp/mm {isZh ? "弧矢 / 子午" : "Sagittal / Tangential"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 bg-[var(--lca-ink)]" />
                  40 lp/mm {isZh ? "微反差解析" : "Fine Resolution"}
                </span>
              </div>
            </div>
          </LcaPanel>

          <LcaPanel
            className="min-w-0 lg:col-span-6"
            engravedLabel="02 · WETZLAR OPTICAL LINEUP"
            header={
              <span className="inline-flex items-center gap-2">
                <Camera size={14} style={{ color: "var(--lca-primary-ink)" }} />
                <span>{isZh ? "三大精密光学机身谱系" : "Precision Optical Camera Systems"}</span>
              </span>
            }
          >
            <div className="divide-y divide-[var(--lca-hairline)]">
              {[
                {
                  code: "M11 / M11 MONOCHROM",
                  zh: "全画幅光学旁轴 · 60MP 三重分辨率背照传感器与 64GB 内置存储",
                  en: "Full-frame optical rangefinder · 60MP Triple-Resolution BSI & 64GB internal",
                  tag: "RANGEFINDER",
                  tone: "crimson" as const,
                },
                {
                  code: "SL3 · L-MOUNT",
                  zh: "全天候铝镁精铣机身 · 专业全画幅无反与 5 轴机身防抖",
                  en: "Weather-sealed milled aluminum body · full-frame L-Mount pro mirrorless",
                  tag: "SL-SYSTEM",
                  tone: "info" as const,
                },
                {
                  code: "Q3 · SUMMILUX 28",
                  zh: "固定 Summilux 28mm f/1.7 ASPH. 微距镜组 · 翻转屏街头纪实",
                  en: "Fixed Summilux 28mm f/1.7 ASPH. Macro · tilting display street compact",
                  tag: "Q-SYSTEM",
                  tone: "brass" as const,
                },
              ].map((body) => (
                <div
                  key={body.code}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div
                      style={{ fontFamily: "var(--lca-font-mono)" }}
                      className="text-xs font-bold text-[var(--lca-ink)]"
                    >
                      {body.code}
                    </div>
                    <div className="text-xs text-[var(--lca-ink-secondary)]">
                      {isZh ? body.zh : body.en}
                    </div>
                  </div>
                  <LcaBadge tone={body.tone} mono>
                    {body.tag}
                  </LcaBadge>
                </div>
              ))}
            </div>
          </LcaPanel>
        </div>

        {/* Leica Galleries Exhibition & Akademie Strip */}
        <LcaPanel
          engravedLabel={`03 · ${activeNav.toUpperCase()} · LEITZ-PARK WETZLAR ARCHIVE`}
          header={
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={14} style={{ color: "var(--lca-success-ink)" }} />
              <span>
                {isZh
                  ? "画廊展讯、学院课程与内容凭证"
                  : "Galleries, Akademie & Content Credentials"}
              </span>
            </span>
          }
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <LcaBanner
                tone="success"
                title={
                  isZh ? "韦茨拉尔秋季纪实银盐展正在开放" : "Wetzlar Autumn Monochrome Exhibition"
                }
                description={
                  isZh
                    ? "全部展出图版均附硬件 C2PA 内容真实性签名与 14-bit DNG EXIF 原始光学档案。"
                    : "All exhibition plates carry hardware C2PA Content Credentials and 14-bit DNG optical provenance."
                }
              />
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-3 lg:col-span-7">
              {[
                {
                  icon: <Eye size={13} />,
                  zh: "暗房接触印样与放大镜",
                  en: "Contact Sheet & Loupe",
                  tag: "GALLERY",
                },
                {
                  icon: <Focus size={13} />,
                  zh: "图版 04 策展专论",
                  en: "Plate 04 Monograph",
                  tag: "ESSAY",
                },
                {
                  icon: <Layers size={13} />,
                  zh: "FOTOS 同步与 6-Bit 登记",
                  en: "FOTOS & 6-Bit Vault",
                  tag: "VAULT",
                },
              ].map((link) => (
                <div
                  key={link.tag}
                  style={{
                    borderColor: "var(--lca-hairline)",
                    borderRadius: "var(--lca-radius-sm)",
                    backgroundColor: "var(--lca-recessed)",
                  }}
                  className="flex flex-col justify-between gap-3 border p-3.5 text-xs"
                >
                  <span className="flex items-center gap-2 font-medium text-[var(--lca-ink)]">
                    <span className="shrink-0 text-[var(--lca-ink-muted)]">{link.icon}</span>
                    <span className="truncate">{isZh ? link.zh : link.en}</span>
                  </span>
                  <span
                    style={{ fontFamily: "var(--lca-font-mono)" }}
                    className="inline-flex items-center justify-between font-semibold text-[var(--lca-primary-ink)]"
                  >
                    <span>{link.tag}</span>
                    <ArrowUpRight size={12} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </LcaPanel>

        {/* Understated Wetzlar Gallery Footer */}
        <footer
          style={{
            backgroundColor: "var(--lca-surface)",
            borderColor: "var(--lca-hairline)",
            borderRadius: "var(--lca-radius-lg)",
          }}
          className="border p-6"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <OptikonMark className="h-5 w-5" />
                <span className="lca-engraved text-[var(--lca-ink)]">WETZLAR OPTIK</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--lca-ink-muted)]">
                {isZh
                  ? "Am Leitz-Park 5 · 35578 Wetzlar, Germany · 精密光学仪器与全球摄影画廊。"
                  : "Am Leitz-Park 5 · 35578 Wetzlar, Germany · Precision optics & worldwide photographic galleries."}
              </p>
            </div>
            {[
              {
                title: isZh ? "光学系统" : "SYSTEMS",
                items: ["M-System", "SL-System", "Q-System", "M-Lenses 6-Bit"],
              },
              {
                title: isZh ? "文化与画廊" : "CULTURE",
                items: isZh
                  ? ["Leica 画廊", "摄影学院 Akademie", "LFI 摄影杂志", "奥斯卡·巴纳克奖"]
                  : ["Leica Galleries", "Leica Akademie", "LFI Magazine", "Oskar Barnack Award"],
              },
              {
                title: isZh ? "客户服务" : "SERVICE",
                items: isZh
                  ? ["Leica FOTOS 应用", "机身固件与手册", "韦茨拉尔原厂保养", "器材序列号认证"]
                  : [
                      "Leica FOTOS App",
                      "Firmware & Manuals",
                      "Wetzlar Customer Care",
                      "Equipment Registry",
                    ],
              },
            ].map((col) => (
              <div key={col.title} className="space-y-2">
                <div className="lca-engraved text-[var(--lca-ink-muted)]">{col.title}</div>
                <ul className="space-y-1.5 text-xs text-[var(--lca-ink-secondary)]">
                  {col.items.map((entry) => (
                    <li key={entry} className="truncate">
                      {entry}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--lca-hairline)] pt-4 font-mono text-[10px] tracking-[0.1em] text-[var(--lca-ink-muted)] uppercase">
            <span>50.5481° N · 8.5162° E · WETZLAR</span>
            <span>C2PA CONTENT CREDENTIALS READY</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
