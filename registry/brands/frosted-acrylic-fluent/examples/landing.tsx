import {
  Check,
  Compass,
  Grid,
  Layers,
  Monitor,
  Sliders,
  Sparkles,
  Sun,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  AcrAcrylicPane,
  AcrBadge,
  AcrButton,
  AcrCommandStrip,
  AcrIcon,
  AcrPrismMark,
  AcrRevealTile,
  type AcrCommandItem,
  type AcrLocale,
} from "../primitives";

interface AcrylicMaterialPreset {
  id: string;
  tier: string;
  blur: string;
  noise: string;
  rim: string;
  tone: "accent" | "teal" | "amber";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  ratio: string;
}

const MATERIAL_PRESETS: AcrylicMaterialPreset[] = [
  {
    id: "daylight-pane",
    tier: "Z1 · PRIMARY PANE",
    blur: "22 px",
    noise: "3.2%",
    rim: "1px Specular",
    tone: "accent",
    icon: Layers,
    title: { zh: "冷昼酸蚀亚克力主窗", en: "Cool Daylight Etched Pane" },
    summary: {
      zh: "22px 饱和模糊叠加隔离 z-index: -1 微米噪点，让冷昼天光温柔穿透面板而不扰乱正文锐度。",
      en: "22px saturated frost layered over isolated z-index: -1 micro-noise grain keeps daylight diffusion tactile and typography crisp.",
    },
    ratio: "15.58:1",
  },
  {
    id: "reveal-tile",
    tier: "Z2 · REVEAL TILE",
    blur: "16 px",
    noise: "3.2%",
    rim: "1px Reveal Rim",
    tone: "teal",
    icon: Sparkles,
    title: { zh: "揭示高光交互磁贴", en: "Reveal-Highlight Control Tile" },
    summary: {
      zh: "悬停与键盘聚焦时仅点亮 1px 边界棱光与柔和对角扫掠，告别刺眼霓虹投影与夸张缩放。",
      en: "Hover and keyboard focus illuminate a crisp 1px border rim and subtle diagonal sheen without neon shadows or bounce.",
    },
    ratio: "14.53:1",
  },
  {
    id: "twilight-deck",
    tier: "Z2 · SLATE LAYER",
    blur: "22 px",
    noise: "4.0%",
    rim: "1px Ice Rim",
    tone: "amber",
    icon: Monitor,
    title: { zh: "暮岩深灰光学面板", en: "Twilight Slate Smoked Layer" },
    summary: {
      zh: "暗室环境下自动收束高光透明度，配合 4.0% 细粒度微噪点与高反差冷霜白字，夜间长时间审读不疲劳。",
      en: "Dark mode calibrates specular rim alpha with 4.0% fine grain and optical frost white ink for calm evening inspection.",
    },
    ratio: "16.71:1",
  },
];

export default function FrostedAcrylicFluentLanding({ locale = "zh" }: { locale?: AcrLocale }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState("stage");
  const [selectedPresetId, setSelectedPresetId] = React.useState("daylight-pane");
  const [blurSetting, setBlurSetting] = React.useState<16 | 22 | 30>(22);
  const [noiseEnabled, setNoiseEnabled] = React.useState(true);
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const activePreset =
    MATERIAL_PRESETS.find((item) => item.id === selectedPresetId) ?? MATERIAL_PRESETS[0];

  const commandItems: AcrCommandItem[] = [
    { id: "stage", label: isZh ? "材质主场" : "Stage", icon: Compass },
    { id: "layers", label: isZh ? "景深栈" : "Z-Stack", icon: Layers, badge: "4" },
    { id: "noise", label: isZh ? "微噪点" : "Micro-Noise", icon: Grid },
    { id: "calibrate", label: isZh ? "光学校准" : "Calibrate", icon: Sliders },
  ];

  const cliSnippet = `tonenote apply frosted-acrylic-fluent --blur ${blurSetting}px --noise ${
    noiseEnabled ? "3.2%" : "off"
  } --reveal-rim 1px`;

  return (
    <div className="acr-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1160px] space-y-6">
        {/* Top Architectural Command Ribbon */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="acr-layer inline-flex items-center gap-3 px-3.5 py-2">
            <AcrPrismMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <div className="acr-display text-sm font-bold text-[var(--acr-ink)]">
                {isZh ? "微光亚克力工坊" : "Vero Surface Lab"}
              </div>
              <div className="acr-mono text-[10px] font-semibold tracking-[0.1em] text-[var(--acr-ink-muted)]">
                FLUENT ACRYLIC · Z0–Z3 OPTICS
              </div>
            </div>
          </div>

          <AcrCommandStrip
            items={commandItems}
            activeId={activeNav}
            onSelect={setActiveNav}
            ariaLabel={isZh ? "工坊主导航栏" : "Studio primary command bar"}
          />
        </header>

        {/* Primary Frosted Acrylic Hero Pane */}
        <AcrAcrylicPane accentRule>
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Architectural Thesis Column */}
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <AcrBadge tone="accent">Z1 · BLUR {blurSetting}PX</AcrBadge>
                <AcrBadge tone="teal">
                  <span className="acr-pulse-halo h-1.5 w-1.5 rounded-full bg-[var(--acr-teal)]" />
                  {noiseEnabled
                    ? isZh
                      ? "SVG 微噪点已隔离"
                      : "SVG MICRO-NOISE ISOLATED"
                    : isZh
                      ? "纯透磨砂模式"
                      : "PURE FROST MODE"}
                </AcrBadge>
                <AcrBadge tone="neutral">1PX REVEAL RIM</AcrBadge>
              </div>

              <h1 className="acr-display text-3xl leading-[1.12] font-bold text-[var(--acr-ink)] sm:text-4xl">
                {isZh
                  ? "微噪点磨砂亚克力与 1px 揭示高光的克制建筑景深。"
                  : "Sculpted frosted acrylic with tactile micro-noise and crisp 1px reveal rims."}
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[var(--acr-ink-sub)] sm:text-base">
                {isZh
                  ? "摒弃浮夸彩虹极光与笨重玻璃塑料反光，微光亚克力工坊将酸蚀磨砂颗粒隔离于 z-index: -1 底层，以 12px 精密建筑圆角、1px 顶部天光棱边与冷昼/暮岩双极对比度塑造沉稳透彻的桌面光感。"
                  : "Free of rainbow aurora wash or glossy plastic chrome, Vero Surface Lab isolates procedural micro-noise grain at z-index: -1 beneath crisp 12px panes, directional 1px specular bevels, and AA-verified cool daylight/twilight depth."}
              </p>

              {/* Live Optical Spec Strip */}
              <div className="acr-well flex flex-wrap items-center justify-between gap-3 p-3.5">
                <div className="flex items-center gap-2.5">
                  <AcrIcon icon={Sun} size="sm" className="text-[var(--acr-accent-text)]" />
                  <div>
                    <div className="text-xs font-semibold text-[var(--acr-ink)]">
                      {isZh ? "实时磨砂模糊与微噪点调谐" : "Live Frost Blur & Micro-Noise"}
                    </div>
                    <div className="acr-mono text-[11px] text-[var(--acr-ink-muted)]">
                      backdrop-filter: blur({blurSetting}px) saturate(145%)
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {([16, 22, 30] as const).map((px) => (
                    <AcrButton
                      key={px}
                      size="sm"
                      variant={blurSetting === px ? "accent" : "acrylic"}
                      onClick={() => setBlurSetting(px)}
                    >
                      {px}px
                    </AcrButton>
                  ))}
                  <AcrButton
                    size="sm"
                    variant={noiseEnabled ? "neutral" : "acrylic"}
                    onClick={() => setNoiseEnabled((prev) => !prev)}
                  >
                    {noiseEnabled
                      ? isZh
                        ? "噪点: 开"
                        : "Grain: On"
                      : isZh
                        ? "噪点: 关"
                        : "Grain: Off"}
                  </AcrButton>
                </div>
              </div>

              {/* Action Bar & CLI Output */}
              <div className="flex flex-wrap items-center gap-2.5">
                <AcrButton variant="accent" onClick={() => setSelectedPresetId("reveal-tile")}>
                  <AcrIcon icon={Sparkles} size="sm" />
                  {isZh ? "检视 1px 揭示棱边" : "Inspect 1px Reveal Rim"}
                </AcrButton>
                <AcrButton variant="acrylic" onClick={() => setCopiedCmd((prev) => !prev)}>
                  <AcrIcon icon={copiedCmd ? Check : Terminal} size="sm" />
                  {copiedCmd
                    ? isZh
                      ? "已标记当前配方"
                      : "Recipe Marked"
                    : isZh
                      ? "标记光学配方"
                      : "Mark Optical Recipe"}
                </AcrButton>
              </div>

              <div className="acr-well overflow-x-auto px-3.5 py-2.5">
                <code className="acr-mono text-xs whitespace-nowrap text-[var(--acr-ink-sub)]">
                  $ {cliSnippet}
                </code>
              </div>
            </div>

            {/* Right Interactive Layered Acrylic Depth Preview */}
            <div className="min-w-0 lg:col-span-5">
              <div className="acr-layer flex h-full flex-col justify-between gap-4 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--acr-border-faint)] pb-3">
                  <div className="min-w-0">
                    <div className="acr-mono text-[10px] font-semibold tracking-[0.11em] text-[var(--acr-accent-text)]">
                      {activePreset.tier}
                    </div>
                    <div className="acr-display mt-0.5 text-base font-bold text-[var(--acr-ink)]">
                      {isZh ? activePreset.title.zh : activePreset.title.en}
                    </div>
                  </div>
                  <AcrBadge tone={activePreset.tone}>{activePreset.ratio}</AcrBadge>
                </div>

                {/* Live Stacked Glass Diagram */}
                <div className="acr-well space-y-2.5 p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--acr-ink-sub)]">
                      {isZh ? "Z1 磨砂模糊半径" : "Z1 Frost Blur"}
                    </span>
                    <span className="acr-mono font-semibold text-[var(--acr-ink)]">
                      {blurSetting} px
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--acr-ink-sub)]">
                      {isZh ? "SVG 微噪点隔离层" : "Isolated SVG Noise"}
                    </span>
                    <span className="acr-mono font-semibold text-[var(--acr-teal-text)]">
                      {noiseEnabled ? `${activePreset.noise} · z-index: -1` : "0% · Off"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--acr-ink-sub)]">
                      {isZh ? "方向性镜面棱边" : "Specular Bevel Rim"}
                    </span>
                    <span className="acr-mono font-semibold text-[var(--acr-accent-text)]">
                      {activePreset.rim}
                    </span>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[var(--acr-ink-sub)]">
                  {isZh ? activePreset.summary.zh : activePreset.summary.en}
                </p>

                <div className="grid grid-cols-3 gap-2 border-t border-[var(--acr-border-faint)] pt-3">
                  <div className="acr-well px-2.5 py-2 text-center">
                    <div className="acr-mono text-[10px] text-[var(--acr-ink-muted)]">RADIUS</div>
                    <div className="acr-mono mt-0.5 text-xs font-semibold text-[var(--acr-ink)]">
                      12 / 8px
                    </div>
                  </div>
                  <div className="acr-well px-2.5 py-2 text-center">
                    <div className="acr-mono text-[10px] text-[var(--acr-ink-muted)]">STROKE</div>
                    <div className="acr-mono mt-0.5 text-xs font-semibold text-[var(--acr-ink)]">
                      1.65 px
                    </div>
                  </div>
                  <div className="acr-well px-2.5 py-2 text-center">
                    <div className="acr-mono text-[10px] text-[var(--acr-ink-muted)]">AA FLOOR</div>
                    <div className="acr-mono mt-0.5 text-xs font-semibold text-[var(--acr-teal-text)]">
                      5.18:1
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AcrAcrylicPane>

        {/* Bottom 3-Column Interactive Reveal-Highlight Material Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {MATERIAL_PRESETS.map((preset) => (
            <AcrRevealTile
              key={preset.id}
              active={preset.id === selectedPresetId}
              onClick={() => setSelectedPresetId(preset.id)}
              className="p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)]">
                  <AcrIcon icon={preset.icon} size="sm" />
                </span>
                <AcrBadge tone={preset.tone}>{preset.blur}</AcrBadge>
              </div>
              <div className="acr-mono mt-3 text-[10px] font-semibold tracking-[0.1em] text-[var(--acr-ink-muted)]">
                {preset.tier}
              </div>
              <h2 className="acr-display mt-1 text-base font-bold text-[var(--acr-ink)]">
                {isZh ? preset.title.zh : preset.title.en}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--acr-ink-sub)]">
                {isZh ? preset.summary.zh : preset.summary.en}
              </p>
            </AcrRevealTile>
          ))}
        </div>
      </div>
    </div>
  );
}
