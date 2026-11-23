import { Activity, ArrowRight, Compass, Radio, ShieldAlert, Zap } from "lucide-react";
import * as React from "react";
import {
  ArwBadge,
  ArwButton,
  ArwDeckEmblem,
  ArwFrame,
  ArwGauge,
  ArwIcon,
  type ArwLocale,
} from "../primitives";

export default function ArwesSciFiFrameLanding({ locale = "zh" }: { locale?: ArwLocale }) {
  const isZh = locale === "zh";
  const [alertMode, setAlertMode] = React.useState<"nominal" | "override">("nominal");
  const [powerVector, setPowerVector] = React.useState(82);
  const [activeSector, setActiveSector] = React.useState("SEC-04");

  const SECTORS = [
    {
      id: "SEC-04",
      name: isZh ? "拉格朗日中继站" : "Lagrange Relay",
      flux: 88,
      latency: "14.2 ms",
    },
    {
      id: "SEC-07",
      name: isZh ? "深空光谱阵列" : "Deep Spectrum Array",
      flux: 64,
      latency: "29.6 ms",
    },
    {
      id: "SEC-11",
      name: isZh ? "极轨量子信标" : "Polar Quantum Beacon",
      flux: 95,
      latency: "8.4 ms",
    },
  ];

  const PILLARS = [
    {
      icon: Compass,
      tag: "SVG 45°",
      title: isZh ? "参数化八边形与切角框体" : "Parametric 45° SVG Wireframes",
      desc: isZh
        ? "结合多边形裁剪与非缩放 SVG 向量描边，打造 Octa / Kranox / Nefrex / Lines 四套科幻指令框体。"
        : "Polygonal clip paths meet non-scaling SVG strokes across Octa, Kranox, Nefrex, and Lines deck frames.",
    },
    {
      icon: Zap,
      tag: "DUAL CHANNEL",
      title: isZh ? "电光青稳态 × 太阳琥珀覆盖" : "Electric Cyan × Solar Amber Signal",
      desc: isZh
        ? "电光青承载常规遥测与轨道导航，太阳琥珀专用于高优覆盖与安全鉴权，形成瞬间可读的视觉层级。"
        : "Electric cyan anchors nominal navigation while solar amber signals priority overrides without visual clutter.",
    },
    {
      icon: Activity,
      tag: "DUAL POLARITY",
      title: isZh ? "深渊青黑舰桥 × 轨道蓝图白昼" : "Abyssal Void × Orbital Blueprint",
      desc: isZh
        ? "深色默认还原科幻星舰暗室全息质感，浅色切换为高对比轨道蓝图实验室，双极全面通过 WCAG AA。"
        : "Default dark mode delivers abyssal command telemetry; light mode shifts to crisp Orbital Blueprint daylight.",
    },
  ];

  const currentSector = SECTORS.find((s) => s.id === activeSector) ?? SECTORS[0];

  return (
    <div className="arw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-10">
        {/* Top Bridge Status Rail */}
        <ArwFrame variant="lines" tone={alertMode === "override" ? "amber" : "cyan"} elevated>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <ArwDeckEmblem className="h-6 w-6 shrink-0" />
              <div className="min-w-0">
                <div className="arw-mono truncate text-xs font-bold tracking-[0.12em] text-[var(--arw-ink)]">
                  HELIOS ARWES DECK // OS-9.4
                </div>
                <div className="arw-mono text-[10.5px] text-[var(--arw-ink-muted)]">
                  {isZh
                    ? "轨道向量同步 · 扫描格栅激活"
                    : "ORBITAL VECTOR LOCK · TELEMETRY GRID ACTIVE"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <ArwBadge tone={alertMode === "override" ? "amber" : "nominal"}>
                {alertMode === "override"
                  ? isZh
                    ? "琥珀警戒覆盖"
                    : "AMBER OVERRIDE"
                  : isZh
                    ? "全系统稳态"
                    : "NOMINAL"}
              </ArwBadge>
              <ArwButton
                size="sm"
                variant={alertMode === "override" ? "cyan" : "amber"}
                onClick={() => setAlertMode((m) => (m === "nominal" ? "override" : "nominal"))}
              >
                <ArwIcon icon={ShieldAlert} size="xs" />
                <span>
                  {alertMode === "override"
                    ? isZh
                      ? "恢复青色稳态"
                      : "RESTORE CYAN"
                    : isZh
                      ? "切换琥珀警戒"
                      : "TRIGGER AMBER"}
                </span>
              </ArwButton>
            </div>
          </div>
        </ArwFrame>

        {/* Primary Hero Kranox Deck */}
        <ArwFrame
          variant="kranox"
          tone={alertMode === "override" ? "amber" : "cyan"}
          pulse={alertMode === "override"}
          title={
            isZh ? "主控甲板 // 赫利俄斯科幻线框系统" : "COMMAND BRIDGE // HELIOS SCIFI WIREFRAME"
          }
          tag={alertMode === "override" ? "PRIORITY // 01" : "SECTOR // 04"}
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <ArwBadge tone="cyan">ARWES · AUGMENTED-UI</ArwBadge>
                <ArwBadge tone="amber">45° CHAMFER GEOMETRY</ArwBadge>
              </div>

              <h1 className="arw-display text-[clamp(1.65rem,3.6vw,2.65rem)] leading-[1.12] font-bold tracking-[0.02em] text-[var(--arw-ink)]">
                {isZh
                  ? "以参数化 SVG 切角与双通道光学线框，构筑下一代星舰级指令界面。"
                  : "Precision 45-degree chamfered SVG frames and dual-channel telemetry for futuristic command UIs."}
              </h1>

              <p className="text-sm leading-relaxed text-[var(--arw-ink-secondary)]">
                {isZh
                  ? "赫利俄斯星舰界面彻底告别圆润消费卡片与单色夜视滤镜，用锋利的八边形多边形裁剪、点阵扫描底纹与高对比青/琥珀双色阶呈现高密度遥测秩序。"
                  : "Helios Arwes Deck breaks away from soft SaaS pills and monochrome night-vision HUDs, pairing sharp polygonal frames with disciplined cyan/amber optics and WCAG AA contrast."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <ArwButton
                  variant="cyan"
                  onClick={() => setPowerVector((p) => (p >= 100 ? 48 : Math.min(100, p + 12)))}
                >
                  <span>{isZh ? "提升轨道功率 (+12%)" : "BOOST VECTOR (+12%)"}</span>
                  <ArwIcon icon={ArrowRight} size="xs" />
                </ArwButton>
                <ArwButton
                  variant="amber"
                  onClick={() => setAlertMode((m) => (m === "nominal" ? "override" : "nominal"))}
                >
                  <ArwIcon icon={Radio} size="xs" />
                  <span>{isZh ? "切换警戒光谱" : "TOGGLE SPECTRUM"}</span>
                </ArwButton>
              </div>

              <ArwGauge
                value={powerVector}
                tone={alertMode === "override" ? "amber" : "cyan"}
                label={isZh ? "主反应堆与子空间矩阵出力" : "Primary Core & Subspace Relay Output"}
              />
            </div>

            {/* Right Orbital Sector Selector */}
            <div className="min-w-0 lg:col-span-4">
              <ArwFrame
                variant="nefrex"
                tone={alertMode === "override" ? "amber" : "cyan"}
                title={isZh ? "轨道扇区遥测" : "ORBITAL SECTORS"}
                elevated
              >
                <div className="space-y-2.5">
                  {SECTORS.map((sec) => {
                    const active = sec.id === activeSector;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => setActiveSector(sec.id)}
                        style={{
                          borderColor: active ? "var(--arw-border)" : "var(--arw-border-subtle)",
                          backgroundColor: active ? "var(--arw-cyan-soft)" : "var(--arw-bg-sunken)",
                        }}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-[var(--arw-focus)]"
                      >
                        <div className="min-w-0">
                          <div className="arw-mono font-bold text-[var(--arw-cyan-text)]">
                            {sec.id}
                          </div>
                          <div className="truncate text-[11px] text-[var(--arw-ink)]">
                            {sec.name}
                          </div>
                        </div>
                        <span className="arw-mono shrink-0 text-[11px] text-[var(--arw-ink-secondary)]">
                          {sec.latency}
                        </span>
                      </button>
                    );
                  })}

                  <div
                    style={{ borderColor: "var(--arw-border-subtle)" }}
                    className="border-t pt-2.5"
                  >
                    <ArwGauge
                      value={currentSector.flux}
                      tone="nominal"
                      label={`${currentSector.id} FLUX`}
                    />
                  </div>
                </div>
              </ArwFrame>
            </div>
          </div>
        </ArwFrame>

        {/* Three Movement Pillars */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PILLARS.map((item) => (
            <ArwFrame key={item.tag} variant="octa" tone="cyan" elevated>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span
                  style={{
                    borderColor: "var(--arw-border)",
                    backgroundColor: "var(--arw-cyan-soft)",
                    color: "var(--arw-cyan-text)",
                  }}
                  className="flex h-9 w-9 items-center justify-center border"
                >
                  <ArwIcon icon={item.icon} size="md" />
                </span>
                <ArwBadge tone="cyan">{item.tag}</ArwBadge>
              </div>
              <h2 className="arw-display text-base font-bold text-[var(--arw-ink)]">
                {item.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--arw-ink-secondary)]">
                {item.desc}
              </p>
            </ArwFrame>
          ))}
        </section>
      </div>
    </div>
  );
}
