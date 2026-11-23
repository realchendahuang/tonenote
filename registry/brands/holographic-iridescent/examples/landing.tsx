import { Check, Copy, Gem, Layers, ShieldCheck, Sparkles, Terminal } from "lucide-react";
import * as React from "react";
import {
  HlgAngleSwitcher,
  HlgAuthSeal,
  HlgBadge,
  HlgButton,
  HlgDispersionBar,
  HlgIcon,
  HlgPrismCard,
  HlgPrismMark,
  HlgTabs,
  hlgAngleClass,
  type HlgAngleId,
  type HlgLocale,
  type HlgSealState,
} from "../primitives";

type SpecimenTabId = "coating" | "seal" | "shield";

interface OpticalSpecimen {
  id: SpecimenTabId;
  serial: string;
  peakNm: number;
  thicknessNm: number;
  incidenceDeg: number;
  refractiveIndex: number;
  sealState: HlgSealState;
  headline: { zh: string; en: string };
  summary: { zh: string; en: string };
  cli: string;
}

const SPECIMENS: OpticalSpecimen[] = [
  {
    id: "coating",
    serial: "SPC-200-01",
    peakNm: 485,
    thicknessNm: 360,
    incidenceDeg: 45,
    refractiveIndex: 1.54,
    sealState: "verified",
    headline: {
      zh: "深黑曜石与珠光雪花石膏上的克制棱镜折射美学",
      en: "Restrained Spectral Prism Borders on Obsidian & Pearl Glass",
    },
    summary: {
      zh: "SPECTRA-200 将全息薄膜干涉严格约束在 1.5px 折射渐变边框与 z-index: -1 底层微光中，让每一行字都安坐于固态高对比护墨镜板之上。",
      en: "SPECTRA-200 confines thin-film iridescence strictly to 1.5px refractive borders and z-index: -1 foil underlayers so every glyph sits on an opaque WCAG-safe glass plate.",
    },
    cli: "spectra-200 verify --serial SPC-200-01 --angle 45deg --isolate strict",
  },
  {
    id: "seal",
    serial: "SPC-200-08",
    peakNm: 542,
    thicknessNm: 410,
    incidenceDeg: 52,
    refractiveIndex: 1.62,
    sealState: "refracting",
    headline: {
      zh: "微缩扭索纹光学防伪印章与布拉格主峰标定",
      en: "Micro-Guilloché Optical Authentication Seals & Bragg Peaks",
    },
    summary: {
      zh: "纯 SVG 同心微缩防伪环实时映射膜厚、折射率与布拉格反射波长，在暗室光谱仪与亮色证书档案态下均保持锐利清晰。",
      en: "Pure-SVG concentric guilloché seals mirror live film thickness, refractive index, and Bragg peak wavelength crisply across darkroom obsidian and pearl alabaster.",
    },
    cli: "spectra-200 mint-seal --serial SPC-200-08 --film 410nm --index 1.62",
  },
  {
    id: "shield",
    serial: "SPC-200-12",
    peakNm: 612,
    thicknessNm: 495,
    incidenceDeg: 64,
    refractiveIndex: 1.71,
    sealState: "verified",
    headline: {
      zh: "isolation: isolate 护墨层彻底告别全息可读性崩坏",
      en: "isolation: isolate Ink Shielding — Zero Contrast Washout",
    },
    summary: {
      zh: "双极全链路色对通过数学审计 >= 5.53:1，杜绝高饱和彩虹背景盖字与毛玻璃发灰，成为 200 套系统收官的光学标杆。",
      en: "Mathematically verified >= 5.53:1 across both polarities — eliminating rainbow-background contrast failure and hazy glass blur for a razor-sharp capstone standard.",
    },
    cli: "spectra-200 audit --serial SPC-200-12 --wcag AA --polarity dual",
  },
];

export default function HolographicIridescentLanding({ locale = "zh" }: { locale?: HlgLocale }) {
  const isZh = locale === "zh";
  const [angle, setAngle] = React.useState<HlgAngleId>("prism");
  const [specimenId, setSpecimenId] = React.useState<SpecimenTabId>("coating");
  const [copied, setCopied] = React.useState(false);

  const current = SPECIMENS.find((s) => s.id === specimenId) ?? SPECIMENS[0];
  const displayPeak = angle === "opal" ? Math.min(680, current.peakNm + 85) : current.peakNm;

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(current.cli).catch(() => undefined);
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={`hlg-root ${hlgAngleClass(angle)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        {/* Top Optical Archive Navigation Strip */}
        <header className="hlg-prism-card flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <HlgPrismMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="hlg-display truncate text-[16px] font-bold text-[var(--hlg-ink)]">
                {isZh ? "光谱棱镜认证局 · SPECTRA-200" : "SPECTRA-200 OPTICAL MINT"}
              </div>
              <div className="hlg-mono truncate text-[11px] text-[var(--hlg-ink-muted)]">
                {isZh
                  ? "第 200 号薄膜光学标准 · 黑曜石 / 珠光雪花石膏双极"
                  : "SERIES 200 THIN-FILM STANDARD · OBSIDIAN & PEARL ALABASTER"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <HlgBadge tone="mint">
              <HlgIcon icon={ShieldCheck} size="xs" />
              <span>{isZh ? "护墨层激活" : "INK SHIELD ON"}</span>
            </HlgBadge>
            <HlgAngleSwitcher angle={angle} onChange={setAngle} locale={locale} />
          </div>
        </header>

        {/* Hero Split: Refractive Rim Prism Showcase + Embossed Auth Seal */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <HlgPrismCard active shimmer className="h-full">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="hlg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                  SERIES 200 // {current.serial}
                </span>
                <HlgTabs
                  value={specimenId}
                  onChange={setSpecimenId}
                  items={[
                    { id: "coating", label: isZh ? "薄膜折射" : "THIN-FILM" },
                    { id: "seal", label: isZh ? "光学印章" : "AUTH SEAL" },
                    { id: "shield", label: isZh ? "护墨隔离" : "INK SHIELD" },
                  ]}
                />
              </div>

              <h1 className="hlg-display mt-4 text-[26px] leading-[1.14] font-bold text-[var(--hlg-ink)] sm:text-[34px]">
                {current.headline[isZh ? "zh" : "en"]}
              </h1>
              <p className="mt-2.5 max-w-[56ch] text-[14px] leading-[1.66] text-[var(--hlg-ink-sub)]">
                {current.summary[isZh ? "zh" : "en"]}
              </p>

              <div className="mt-5">
                <HlgDispersionBar
                  peakNm={displayPeak}
                  filmThicknessNm={current.thicknessNm}
                  incidenceDeg={current.incidenceDeg}
                  locale={locale}
                />
              </div>

              {/* Optical Verification CLI */}
              <div className="hlg-chamber mt-5 flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 overflow-x-auto">
                  <code className="hlg-mono block text-[12px] whitespace-nowrap text-[var(--hlg-angle-text)]">
                    $ {current.cli}
                  </code>
                </div>
                <HlgButton
                  variant="outline"
                  onClick={handleCopy}
                  className="shrink-0 px-3 py-1.5 text-[11.5px]"
                >
                  <HlgIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied ? (isZh ? "已复制" : "COPIED") : isZh ? "复制校验指令" : "COPY CLI"}
                  </span>
                </HlgButton>
              </div>
            </HlgPrismCard>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <HlgPrismCard active shimmer className="h-full">
              <HlgAuthSeal
                serial={current.serial}
                peakNm={displayPeak}
                refractiveIndex={current.refractiveIndex}
                state={current.sealState}
                locale={locale}
              />
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="hlg-deck p-2.5">
                  <div className="hlg-mono text-[10px] text-[var(--hlg-ink-muted)] uppercase">
                    {isZh ? "镀膜厚度" : "FILM DEPTH"}
                  </div>
                  <div className="hlg-mono mt-0.5 text-[14px] font-bold text-[var(--hlg-ink)]">
                    {current.thicknessNm} nm
                  </div>
                </div>
                <div className="hlg-deck p-2.5">
                  <div className="hlg-mono text-[10px] text-[var(--hlg-ink-muted)] uppercase">
                    {isZh ? "折射率 n" : "INDEX n"}
                  </div>
                  <div className="hlg-mono mt-0.5 text-[14px] font-bold text-[var(--hlg-iris-text)]">
                    {current.refractiveIndex.toFixed(2)} BK7
                  </div>
                </div>
              </div>
            </HlgPrismCard>
          </div>
        </section>

        {/* Bottom 3 Optical Architecture Pillars */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: Gem,
              tag: "1.5PX PRISM RIM",
              title: isZh ? "克制折射渐变边框" : "Hairline Refractive Borders",
              body: isZh
                ? "虹彩仅沿着 1.5px 边界色散流转，主体卡片保持纯净黑曜石镜板或纯白雪花石膏，拒绝廉价彩虹铺满。"
                : "Iridescence traces only the 1.5px prism rim while card interiors remain calm obsidian glass or pure pearl alabaster.",
            },
            {
              icon: Layers,
              tag: "ISOLATION Z-1",
              title: isZh ? "护墨隔离层架构" : "Isolation Ink-Shield Stack",
              body: isZh
                ? "全息微光层严格锁定在 isolation: isolate 内部的 z-index: -1，文字与徽章双极全量达标 >= 5.53:1 AA。"
                : "Foil shimmer stays strictly locked at z-index: -1 inside isolation: isolate, safeguarding >= 5.53:1 contrast everywhere.",
            },
            {
              icon: Sparkles,
              tag: "OPTICAL SEAL",
              title: isZh ? "微缩扭索纹防伪印章" : "Micro-Guilloché Auth Seals",
              body: isZh
                ? "内联 SVG 同心干涉纹章实时响应入射角与膜厚变化，无外链位图、支持减弱动态偏好与 390px 窄屏自适应。"
                : "Inline SVG interference seals respond live to incidence angle & film depth with zero external bitmaps and full 390px safety.",
            },
          ].map((pillar) => (
            <HlgPrismCard key={pillar.tag}>
              <div className="flex items-center justify-between gap-2">
                <HlgIcon icon={pillar.icon} size="md" className="text-[var(--hlg-angle-text)]" />
                <span className="hlg-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)]">
                  {pillar.tag}
                </span>
              </div>
              <h2 className="hlg-display mt-3 text-[16px] font-bold text-[var(--hlg-ink)]">
                {pillar.title}
              </h2>
              <p className="mt-1.5 text-[13px] leading-[1.62] text-[var(--hlg-ink-sub)]">
                {pillar.body}
              </p>
            </HlgPrismCard>
          ))}
        </section>

        <footer className="hlg-deck flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-[11.5px]">
          <div className="hlg-mono flex items-center gap-2 text-[var(--hlg-ink-sub)]">
            <HlgIcon icon={Terminal} size="xs" className="text-[var(--hlg-angle-text)]" />
            <span>
              {isZh
                ? "SPECTRA-200 光学标准 · 双极色差校验通过"
                : "SPECTRA-200 OPTICAL ARCHIVE · DUAL-POLARITY AUDITED"}
            </span>
          </div>
          <span className="hlg-mono text-[var(--hlg-ink-muted)]">OBSIDIAN DARK · PEARL LIGHT</span>
        </footer>
      </div>
    </div>
  );
}
