import { Activity, Box, Check, Copy, Crosshair, Grid3X3, Radio, Terminal } from "lucide-react";
import * as React from "react";
import {
  VctBadge,
  VctBeamPicker,
  VctButton,
  VctHorizonMesh,
  VctIcon,
  VctPolyMark,
  VctWireframeBox,
  vctBeamClass,
  type VctBeamId,
  type VctLocale,
  type VctPolyShape,
} from "../primitives";

interface VectorSpecCard {
  id: string;
  code: string;
  tone: "cyan" | "emerald" | "amber";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  metric: string;
}

const SPEC_CARDS: VectorSpecCard[] = [
  {
    id: "beam",
    code: "DEFLECT · XY",
    tone: "cyan",
    icon: Crosshair,
    title: { zh: "纯线稿 1px 电子束", en: "Razor 1px Vector Beam" },
    desc: {
      zh: "零实心填充、零渐变光球，所有界面边界与几何体均由精准 1px 折线构成。",
      en: "Zero solid fills or soft blobs — every container and polyhedron is drawn purely in crisp 1px vector strokes.",
    },
    metric: "60.0 HZ",
  },
  {
    id: "mesh",
    code: "MESH · 3D",
    tone: "emerald",
    icon: Grid3X3,
    title: { zh: "透视三维地平线网", en: "3D Horizon Wire Mesh" },
    desc: {
      zh: "实时切换正八面体、光轨线框与轨道环面，支持一键暂停扫描与减弱动效。",
      en: "Switch hollow octahedron, light-cycle grid, and orbital torus wireframes atop a live perspective grid.",
    },
    metric: "142 µS",
  },
  {
    id: "scope",
    code: "TEK · 4010",
    tone: "amber",
    icon: Activity,
    title: { zh: "双通道示波器校准", en: "Dual-Beam Oscilloscope" },
    desc: {
      zh: "磷光青与矢量翡翠双通道实时切换，浅色模式无缝切至高对比工程绘图纸。",
      en: "Live Phosphor Cyan and Vector Emerald switching paired with an engineering blueprint-drafting light polarity.",
    },
    metric: "AA >= 5.7:1",
  },
];

export default function CyberWireframeVectorLanding({ locale = "zh" }: { locale?: VctLocale }) {
  const isZh = locale === "zh";
  const [beam, setBeam] = React.useState<VctBeamId>("cyan");
  const [shape, setShape] = React.useState<VctPolyShape>("octahedron");
  const [animated, setAnimated] = React.useState(true);
  const [copied, setCopied] = React.useState(false);

  const bootCmd = `vectra82 boot --beam ${beam} --mesh ${shape} --stroke 1px --fill none`;

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(bootCmd).catch(() => {});
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      className={`vct-root ${vctBeamClass(beam)} min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9`}
    >
      <div className="mx-auto max-w-[1160px] space-y-6">
        {/* Top Vector Console Header Strip */}
        <header className="vct-wireframe flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <VctPolyMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <div className="vct-display text-sm font-bold text-[var(--vct-ink)]">
                {isZh ? "矢量 82 示波器控制台" : "VECTRA-82 WIREFRAME CONSOLE"}
              </div>
              <div className="vct-mono text-[10px] tracking-[0.1em] text-[var(--vct-ink-muted)]">
                CALLIGRAPHIC CRT · 1982 VECTOR ENGINE
              </div>
            </div>
          </div>
          <VctBeamPicker value={beam} onChange={setBeam} locale={locale} />
        </header>

        {/* Primary Hero Wireframe Viewport */}
        <VctWireframeBox active className="p-5 sm:p-7">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <VctBadge tone="cyan">CRT · 1982 VECTOR</VctBadge>
                <VctBadge tone="emerald">
                  <span className="vct-beam-blink h-1.5 w-1.5 bg-[var(--vct-emerald)]" />
                  {isZh ? "纯线稿零填充" : "ZERO SOLID FILL"}
                </VctBadge>
              </div>

              <h1 className="vct-display text-2xl leading-[1.16] font-bold text-[var(--vct-ink)] sm:text-4xl">
                {isZh
                  ? "以 1px 发光矢量线框重构 1982 阴极射线空间。"
                  : "Pure 1px glowing vector wireframes across pitch cathode black."}
              </h1>

              <p className="text-sm leading-relaxed text-[var(--vct-ink-sub)]">
                {isZh
                  ? "致敬 1982 Vectrex 矢量主机、早期线框科幻影像与 Tektronix 4010 荧光示波终端。全系统以空心多边形、顶点十字准星与三维透视地平线网构建秩序，绝不使用模糊毛玻璃或实心霓虹块。"
                  : "Honoring 1982 Vectrex calligraphic displays, early wireframe cinematography, and Tektronix 4010 storage oscilloscopes. Built strictly from hollow 1px polygons, corner [+] vertex ticks, and 3D horizon wire meshes."}
              </p>

              {/* Wireframe Polyhedron Selector */}
              <div className="vct-chamber space-y-2.5 p-3.5">
                <div className="vct-mono flex items-center justify-between text-[11px] text-[var(--vct-ink-muted)]">
                  <span>{isZh ? "切换三维纯线框几何体" : "SELECT 3D WIREFRAME POLYHEDRON"}</span>
                  <span className="text-[var(--vct-beam-text)]">{shape.toUpperCase()}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "octahedron", zh: "正八面体", en: "OCTAHEDRON" },
                      { id: "cycle-grid", zh: "光轨线框", en: "LIGHT CYCLE" },
                      { id: "torus", zh: "轨道环面", en: "ORBIT TORUS" },
                    ] as const
                  ).map((item) => (
                    <VctButton
                      key={item.id}
                      size="sm"
                      variant={shape === item.id ? "solid" : "outline"}
                      onClick={() => setShape(item.id)}
                    >
                      <VctIcon icon={Box} size="xs" />
                      {isZh ? item.zh : item.en}
                    </VctButton>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <VctButton variant="outline" onClick={() => setAnimated((v) => !v)}>
                  <VctIcon icon={Radio} size="sm" />
                  {animated
                    ? isZh
                      ? "锁定地平线网"
                      : "FREEZE HORIZON MESH"
                    : isZh
                      ? "启动透视扫描"
                      : "ENGAGE MESH SWEEP"}
                </VctButton>
                <VctButton
                  variant="muted"
                  onClick={() => setBeam((prev) => (prev === "cyan" ? "emerald" : "cyan"))}
                >
                  <VctIcon icon={Crosshair} size="sm" />
                  {isZh ? "反转电子束色道" : "SWAP PHOSPHOR BEAM"}
                </VctButton>
              </div>
            </div>

            {/* Right Live 3D Perspective Wire Mesh Stage */}
            <div className="min-w-0 space-y-3 lg:col-span-6">
              <VctHorizonMesh
                shape={shape}
                animated={animated}
                label={`VECTRA-82 · ${shape.toUpperCase()}`}
              />
              <div className="vct-chamber flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
                <div className="vct-mono flex min-w-0 items-center gap-2 overflow-x-auto text-xs text-[var(--vct-ink-sub)]">
                  <VctIcon icon={Terminal} size="xs" className="text-[var(--vct-beam-text)]" />
                  <code className="whitespace-nowrap">{bootCmd}</code>
                </div>
                <VctButton size="sm" variant="outline" onClick={handleCopy}>
                  <VctIcon icon={copied ? Check : Copy} size="xs" />
                  {copied ? (isZh ? "已复制" : "COPIED") : isZh ? "复制指令" : "COPY"}
                </VctButton>
              </div>
            </div>
          </div>
        </VctWireframeBox>

        {/* Three Pure-Outline Spec Wireframes */}
        <div className="grid gap-4 md:grid-cols-3">
          {SPEC_CARDS.map((card) => (
            <VctWireframeBox key={card.id} className="flex flex-col justify-between gap-3 p-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <VctBadge tone={card.tone}>{card.code}</VctBadge>
                  <span className="vct-mono text-xs font-semibold text-[var(--vct-ink-muted)]">
                    {card.metric}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[var(--vct-ink)]">
                  <VctIcon icon={card.icon} size="md" className="text-[var(--vct-beam-text)]" />
                  <h2 className="vct-display text-base font-bold">
                    {isZh ? card.title.zh : card.title.en}
                  </h2>
                </div>
                <p className="text-xs leading-relaxed text-[var(--vct-ink-sub)]">
                  {isZh ? card.desc.zh : card.desc.en}
                </p>
              </div>
            </VctWireframeBox>
          ))}
        </div>
      </div>
    </div>
  );
}
