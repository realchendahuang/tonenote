import { Aperture, ArrowUpRight, Camera, Eye, Focus, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  LcaBadge,
  LcaBanner,
  LcaButton,
  LcaPanel,
  LcaViewfinderFrame,
  OptikonMark,
  type FocalFrameMm,
} from "../primitives";

interface LensPreset {
  mm: FocalFrameMm;
  name: string;
  aperture: string;
  shutter: string;
  iso: string;
  minFocus: string;
  elements: string;
  descZh: string;
  descEn: string;
}

const LENS_PRESETS: LensPreset[] = [
  {
    mm: "28",
    name: "28mm f/2.8 ASPH",
    aperture: "f/2.8",
    shutter: "1/500s",
    iso: "ISO 200",
    minFocus: "0.7 m",
    elements: "8 Elements / 6 Groups",
    descZh: "紧凑街头广角结构，畸变趋近于零，保留开阔环境叙事张力。",
    descEn:
      "Compact documentary wide-angle with near-zero distortion for architectural street narratives.",
  },
  {
    mm: "35",
    name: "35mm f/1.4 ASPH",
    aperture: "f/1.4",
    shutter: "1/1000s",
    iso: "ISO 400",
    minFocus: "0.4 m",
    elements: "9 Elements / 5 Groups",
    descZh: "经典纪实人文焦段，全开光圈即具凌厉焦内微反差与柔和焦外过渡。",
    descEn:
      "Canonical reportage focal length balancing biting wide-open micro-contrast with organic bokeh.",
  },
  {
    mm: "50",
    name: "50mm f/1.4 ASPH",
    aperture: "f/1.4",
    shutter: "1/1000s",
    iso: "ISO 400",
    minFocus: "0.45 m",
    elements: "8 Elements / 5 Groups",
    descZh: "韦茨拉尔标准参考镜头，11 片光圈叶片缔造油润银盐影调层次。",
    descEn:
      "Wetzlar reference normal lens with 11 aperture blades sculpted for silver-gelatin tonal roll-off.",
  },
  {
    mm: "90",
    name: "90mm f/2 APO",
    aperture: "f/2.0",
    shutter: "1/2000s",
    iso: "ISO 100",
    minFocus: "1.0 m",
    elements: "5 Elements / 5 Groups",
    descZh: "复消色差中长焦肖像镜组，极低色散与精准空间压缩感。",
    descEn:
      "Apochromatic portrait short-telephoto eliminating chromatic aberration with poised spatial compression.",
  },
];

export default function LeicaKameraLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [focalMm, setFocalMm] = React.useState<FocalFrameMm>("50");

  const activeLens = LENS_PRESETS.find((l) => l.mm === focalMm) ?? LENS_PRESETS[2];

  return (
    <div
      style={{
        backgroundColor: "var(--lca-bg)",
        color: "var(--lca-ink)",
        fontFamily: "var(--lca-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      {/* Austere Monochrome Gallery & Optical Top Bar */}
      <header
        style={{
          backgroundColor: "var(--lca-surface)",
          borderColor: "var(--lca-hairline)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <OptikonMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="lca-engraved text-[var(--lca-ink-muted)]">
                OPTIKON · WETZLAR ARCHIV
              </div>
              <div className="truncate text-sm font-semibold text-[var(--lca-ink)]">
                {isZh ? "韦茨拉尔旁轴光学与画廊系统" : "Wetzlar Optical & Gallery System"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LcaBadge tone="crimson" dot pulse mono>
              M-SYSTEM · 60MP
            </LcaBadge>
            <LcaButton variant="primary" size="sm">
              {isZh ? "预约试拍" : "Book Viewing"}
            </LcaButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
        {/* Hero Instrument Showcase + Live Rangefinder Brightline Preview */}
        <section
          style={{
            backgroundColor: "var(--lca-surface)",
            borderColor: "var(--lca-hairline)",
            borderRadius: "var(--lca-radius-lg)",
            boxShadow: "var(--lca-shadow-print)",
          }}
          className="grid grid-cols-1 gap-6 border p-5 lg:grid-cols-12 lg:p-6"
        >
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <LcaBadge tone="neutral" mono>
                BLACK-PAINT BRASS
              </LcaBadge>
              <LcaBadge tone="success" mono>
                C2PA SIGNED
              </LcaBadge>
              <LcaBadge tone="brass" mono>
                6-BIT CODED
              </LcaBadge>
            </div>

            <div className="space-y-2">
              <div className="lca-engraved text-[var(--lca-primary-ink)]">
                {isZh ? "纯粹光学减法 · 决定性瞬间" : "REDUCTION TO THE ESSENTIAL"}
              </div>
              <h1
                style={{ fontFamily: "var(--lca-font-serif)" }}
                className="text-2xl leading-[1.15] font-medium tracking-[-0.02em] text-[var(--lca-ink)] sm:text-3xl"
              >
                {isZh
                  ? `OPT-M11 与 ${activeLens.name} 光学旁轴`
                  : `OPT-M11 paired with ${activeLens.name}`}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--lca-ink-secondary)]">
                {isZh ? activeLens.descZh : activeLens.descEn}
              </p>
            </div>

            {/* Interactive Focal-Length Brightline Selector */}
            <div className="space-y-2">
              <div className="lca-engraved text-[var(--lca-ink-muted)]">
                {isZh ? "切换旁轴亮线取景焦段" : "SELECT BRIGHTLINE FRAMELINE"}
              </div>
              <div
                style={{
                  backgroundColor: "var(--lca-recessed)",
                  borderColor: "var(--lca-hairline)",
                  borderRadius: "var(--lca-radius-sm)",
                }}
                className="grid grid-cols-4 gap-1.5 border p-1.5"
                role="tablist"
                aria-label={isZh ? "焦段亮线选择" : "Select brightline focal length"}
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
                      style={{
                        backgroundColor: active ? "var(--lca-primary)" : "transparent",
                        color: active ? "var(--lca-on-primary)" : "var(--lca-ink-secondary)",
                        borderRadius: "var(--lca-radius-xs)",
                        fontFamily: "var(--lca-font-mono)",
                      }}
                      className="lca-ctrl lca-focus lca-tabular cursor-pointer py-1.5 text-xs font-semibold"
                    >
                      {preset.mm}mm
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Engraved Lens Barrel Telemetry Strip */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: isZh ? "最大光圈" : "APERTURE", val: activeLens.aperture },
                { label: isZh ? "快门速度" : "SHUTTER", val: activeLens.shutter },
                { label: isZh ? "最近对焦" : "MIN FOCUS", val: activeLens.minFocus },
                { label: isZh ? "原生感光" : "BASE ISO", val: activeLens.iso },
              ].map((spec) => (
                <div
                  key={spec.label}
                  style={{
                    backgroundColor: "var(--lca-recessed)",
                    borderColor: "var(--lca-hairline)",
                    borderRadius: "var(--lca-radius-sm)",
                  }}
                  className="border px-3 py-2"
                >
                  <div className="lca-engraved text-[var(--lca-ink-muted)]">{spec.label}</div>
                  <div
                    style={{ fontFamily: "var(--lca-font-mono)" }}
                    className="lca-tabular mt-1 text-xs font-bold text-[var(--lca-ink)] sm:text-sm"
                  >
                    {spec.val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live Proportional Brightline Rangefinder Viewfinder */}
          <div className="flex min-w-0 flex-col justify-between gap-3 lg:col-span-6">
            <LcaViewfinderFrame
              focalMm={activeLens.mm}
              aperture={activeLens.aperture}
              shutter={activeLens.shutter}
              iso={activeLens.iso}
              ev="+0.0"
              caption={activeLens.name}
            />

            <div
              style={{
                backgroundColor: "var(--lca-recessed)",
                borderColor: "var(--lca-hairline)",
                borderRadius: "var(--lca-radius-sm)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5 text-xs"
            >
              <span className="inline-flex items-center gap-2 font-medium text-[var(--lca-ink-secondary)]">
                <Aperture size={13} style={{ color: "var(--lca-primary-ink)" }} />
                <span>{isZh ? "光学镜组结构" : "Optical Formula"}</span>
              </span>
              <span
                style={{ fontFamily: "var(--lca-font-mono)" }}
                className="lca-tabular font-semibold text-[var(--lca-ink)]"
              >
                {activeLens.elements}
              </span>
            </div>
          </div>
        </section>

        {/* Bottom Exhibition & Optical Architecture Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <LcaPanel
            className="lg:col-span-7"
            engravedLabel="01 · WETZLAR OPTICAL LINEUP"
            header={
              <span className="inline-flex items-center gap-2">
                <Camera size={14} style={{ color: "var(--lca-primary-ink)" }} />
                <span>{isZh ? "三大精密光学机身谱系" : "Three Precision Optical Lineages"}</span>
              </span>
            }
          >
            <div className="divide-y divide-[var(--lca-hairline)]">
              {[
                {
                  code: "OPT-M11",
                  zh: "全画幅旁轴数字相机 · 60MP 三重分辨率背照传感器",
                  en: "Full-frame digital rangefinder · 60MP Triple-Resolution BSI sensor",
                  tag: "RANGEFINDER",
                  tone: "crimson" as const,
                },
                {
                  code: "OPT-SL3",
                  zh: "全天候全画幅专业无反 · 铝镁全密封机身与 L 卡口生态",
                  en: "Weather-sealed full-frame mirrorless · machined chassis & L-Mount",
                  tag: "PRO HYBRID",
                  tone: "info" as const,
                },
                {
                  code: "OPT-Q3",
                  zh: "固定 28mm f/1.7 微距全画幅便携机 · 瞬时街头构图",
                  en: "Fixed 28mm f/1.7 Macro full-frame compact · effortless street framing",
                  tag: "COMPACT 28",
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

          <LcaPanel
            className="lg:col-span-5"
            engravedLabel="02 · GALLERY CURATION & PROVENANCE"
            header={
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={14} style={{ color: "var(--lca-success-ink)" }} />
                <span>{isZh ? "档案画廊与真实性认证" : "Archival Gallery & Provenance"}</span>
              </span>
            }
          >
            <div className="space-y-3">
              <LcaBanner
                tone="success"
                title={
                  isZh ? "Wetzlar 秋季纪实银盐展正在开放" : "Wetzlar Autumn Monochrome Exhibition"
                }
                description={
                  isZh
                    ? "全部展出图版均附 C2PA 原始底片数字签名与 14-bit DNG EXIF 光学档案。"
                    : "All exhibition plates include hardware C2PA provenance and 14-bit DNG optical logs."
                }
              />

              <div className="space-y-2">
                {[
                  {
                    icon: <Eye size={13} />,
                    zh: "进入接触印样画廊与暗房放大镜",
                    en: "Open Contact-Sheet Loupe & EXIF",
                    tag: "LOUPE",
                  },
                  {
                    icon: <Focus size={13} />,
                    zh: "阅读图版 04 策展图录与景深标尺",
                    en: "Read Plate 04 Monograph & DoF",
                    tag: "PLATE-04",
                  },
                  {
                    icon: <ShieldCheck size={13} />,
                    zh: "机身序列号登记与 6-Bit 镜头校准",
                    en: "Body Registration & 6-Bit Coding",
                    tag: "VAULT",
                  },
                ].map((link) => (
                  <div
                    key={link.tag}
                    style={{
                      borderColor: "var(--lca-hairline)",
                      borderRadius: "var(--lca-radius-sm)",
                    }}
                    className="flex items-center justify-between gap-2 border px-3 py-2.5 text-xs"
                  >
                    <span className="flex min-w-0 items-center gap-2 font-medium text-[var(--lca-ink)]">
                      <span className="shrink-0 text-[var(--lca-ink-muted)]">{link.icon}</span>
                      <span className="truncate">{isZh ? link.zh : link.en}</span>
                    </span>
                    <span
                      style={{ fontFamily: "var(--lca-font-mono)" }}
                      className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--lca-primary-ink)]"
                    >
                      <span>{link.tag}</span>
                      <ArrowUpRight size={12} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </LcaPanel>
        </div>
      </main>
    </div>
  );
}
