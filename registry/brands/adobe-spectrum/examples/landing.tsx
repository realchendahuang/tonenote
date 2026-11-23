import { ArrowRight, CheckCircle2, Layers, Palette, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  ChromaForgeMark,
  SpectrumActionButton,
  SpectrumBadge,
  SpectrumButton,
  SpectrumIcon,
  SpectrumPanel,
} from "../primitives";

const COLOR_PROFILES = [
  {
    id: "p3",
    name: "Display P3",
    bitDepth: "16-bit",
    coverage: "99.8%",
    deltaE: "0.42",
    tone: "accent" as const,
    note: {
      zh: "广色域屏幕与数字产品主控管线，四阶中性灰界面零偏色干扰。",
      en: "Wide-gamut screen pipeline framed by strictly neutral four-step gray chrome.",
    },
    bars: [92, 86, 78, 95, 84],
  },
  {
    id: "srgb",
    name: "sRGB IEC61966",
    bitDepth: "8-bit",
    coverage: "100.0%",
    deltaE: "0.28",
    tone: "positive" as const,
    note: {
      zh: "跨端 Web 交付与设计令牌同步基准，自动校准导出切片对比度。",
      en: "Cross-browser web delivery baseline with automated contrast calibration.",
    },
    bars: [76, 82, 90, 74, 88],
  },
  {
    id: "cmyk",
    name: "CMYK Coated v3",
    bitDepth: "16-bit",
    coverage: "94.2%",
    deltaE: "0.85",
    tone: "magenta" as const,
    note: {
      zh: "印刷软打样与专色叠印实时预警，高饱和溢色图层即刻高亮。",
      en: "Print soft-proofing with instant out-of-gamut and spot-ink overprint alerts.",
    },
    bars: [68, 74, 86, 91, 79],
  },
] as const;

export default function SpectrumLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [profileIdx, setProfileIdx] = React.useState(0);
  const [published, setPublished] = React.useState(false);
  const active = COLOR_PROFILES[profileIdx];

  return (
    <div
      style={{
        backgroundColor: "var(--spc-bg)",
        color: "var(--spc-ink)",
        fontFamily: "var(--spc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Studio Bar */}
        <header
          style={{
            backgroundColor: "var(--spc-layer-1)",
            border: "1px solid var(--spc-border)",
            borderRadius: "var(--spc-radius-lg)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
          <div className="flex items-center gap-2.5">
            <ChromaForgeMark className="h-7 w-7" />
            <div>
              <div className="text-sm font-bold tracking-[-0.015em]">
                {isZh ? "色域工坊 · ChromaForge Studio" : "ChromaForge Studio"}
              </div>
              <div
                style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
                className="text-[10px]"
              >
                spectrum-2 · creative-suite · dtcg
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SpectrumBadge tone="positive" dot pulse>
              {isZh ? "校色引擎就绪" : "Color Engine Live"}
            </SpectrumBadge>
            <SpectrumButton variant="secondary" size="sm">
              {isZh ? "设计规范" : "Design Specs"}
            </SpectrumButton>
            <SpectrumButton
              variant="accent"
              size="sm"
              onClick={() => setPublished((prev) => !prev)}
            >
              <span>
                {published
                  ? isZh
                    ? "已同步资产库"
                    : "Library Synced"
                  : isZh
                    ? "发布资产库"
                    : "Publish Library"}
              </span>
              <SpectrumIcon icon={published ? CheckCircle2 : ArrowRight} size="xs" />
            </SpectrumButton>
          </div>
        </header>

        {/* Hero Split */}
        <section className="grid items-start gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <SpectrumBadge tone="accent" dot>
              {isZh ? "四阶中性灰度 · 药丸主控件" : "Four-Step Neutrals · Pill Controls"}
            </SpectrumBadge>
            <h1 className="text-2xl leading-[1.14] font-bold tracking-[-0.025em] sm:text-4xl">
              {isZh
                ? "让创意作品成为画布里唯一的色彩主角"
                : "Keep every pixel of chrome neutral around your craft"}
            </h1>
            <p
              style={{ color: "var(--spc-ink-secondary)" }}
              className="text-xs leading-relaxed sm:text-sm"
            >
              {isZh
                ? "基于 Spectrum 2 W3C DTCG 令牌体系构建：严格的四阶无偏色灰阶承载矢量图层与色彩管理，药丸主按钮聚焦核心交付，8px 工具栏确保检视操作零干扰。"
                : "Grounded in Spectrum 2 W3C DTCG tokens: achromatic four-step neutral surfaces frame color-critical artboards, pill CTAs guide publishing workflows, and compact 8px tool controls stay whisper-quiet."}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <SpectrumButton variant="accent" size="lg">
                <SpectrumIcon icon={Layers} size="sm" />
                <span>{isZh ? "打开资产检视器" : "Open Asset Inspector"}</span>
              </SpectrumButton>
              <SpectrumButton variant="secondary" size="lg">
                <SpectrumIcon icon={Palette} size="sm" />
                <span>{isZh ? "预览色彩配置" : "Explore Profiles"}</span>
              </SpectrumButton>
            </div>
          </div>

          {/* Interactive Color Profile Preview Stage */}
          <SpectrumPanel level={1} elevated className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {COLOR_PROFILES.map((prof, idx) => (
                  <SpectrumActionButton
                    key={prof.id}
                    selected={idx === profileIdx}
                    onClick={() => setProfileIdx(idx)}
                  >
                    {prof.name}
                  </SpectrumActionButton>
                ))}
              </div>
              <SpectrumBadge tone={active.tone} dot>
                {active.bitDepth}
              </SpectrumBadge>
            </div>

            {/* Artboard Stage Container */}
            <div
              style={{
                backgroundColor: "var(--spc-bg-artboard)",
                border: "1px solid var(--spc-border)",
                borderRadius: "var(--spc-radius-md)",
              }}
              className="space-y-3 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold">{active.name}</span>
                <span
                  style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
                  className="spc-tabular text-[11px]"
                >
                  ΔE {active.deltaE} · {active.coverage}
                </span>
              </div>

              {/* Vector Gamut Channel Bars */}
              <div className="grid grid-cols-5 gap-2 pt-1">
                {active.bars.map((val, i) => {
                  const labels = ["R", "G", "B", "P3", "L*"];
                  const fills = [
                    "var(--spc-negative)",
                    "var(--spc-positive)",
                    "var(--spc-accent)",
                    "var(--spc-magenta)",
                    "var(--spc-ink-secondary)",
                  ];
                  return (
                    <div
                      key={labels[i]}
                      style={{
                        backgroundColor: "var(--spc-layer-1)",
                        border: "1px solid var(--spc-border)",
                        borderRadius: "var(--spc-radius-sm)",
                      }}
                      className="space-y-1.5 p-2 text-center"
                    >
                      <div
                        style={{ backgroundColor: "var(--spc-layer-3)" }}
                        className="mx-auto flex h-16 w-4 items-end overflow-hidden rounded-full"
                      >
                        <div
                          style={{
                            height: `${val}%`,
                            backgroundColor: fills[i],
                            transition: "height 240ms cubic-bezier(0.2, 0, 0, 1)",
                          }}
                          className="w-full rounded-full"
                        />
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--spc-font-mono)",
                          color: "var(--spc-ink-muted)",
                        }}
                        className="spc-tabular text-[10px] font-semibold"
                      >
                        {labels[i]} {val}
                      </div>
                    </div>
                  );
                })}
              </div>

              <p style={{ color: "var(--spc-ink-secondary)" }} className="text-xs leading-relaxed">
                {active.note[locale]}
              </p>
            </div>

            {/* 3 Capability Highlights */}
            <div className="grid gap-2.5 sm:grid-cols-3">
              {[
                {
                  icon: Layers,
                  title: isZh ? "四阶中性海拔" : "4-Step Neutral Ladder",
                  meta: "L1 / BG / L2 / L3",
                },
                {
                  icon: SlidersHorizontal,
                  title: isZh ? "精确数值检视" : "Tabular Inspector",
                  meta: "X · Y · W · H · %",
                },
                {
                  icon: Palette,
                  title: isZh ? "W3C DTCG 令牌" : "W3C DTCG Tokens",
                  meta: "Apache-2.0 Spec",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  style={{
                    backgroundColor: "var(--spc-layer-2)",
                    border: "1px solid var(--spc-border)",
                    borderRadius: "var(--spc-radius-md)",
                  }}
                  className="space-y-1 p-3"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <SpectrumIcon icon={card.icon} size="xs" />
                    <span>{card.title}</span>
                  </div>
                  <div
                    style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
                    className="text-[11px]"
                  >
                    {card.meta}
                  </div>
                </div>
              ))}
            </div>
          </SpectrumPanel>
        </section>
      </div>
    </div>
  );
}
