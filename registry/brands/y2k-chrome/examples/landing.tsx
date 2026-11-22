import * as React from "react";
import {
  ArrowUpRight,
  Check,
  Disc3,
  Pause,
  Play,
  Radio,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  Y2kAcidTicker,
  Y2kBarcodeStrip,
  Y2kButton,
  Y2kChromeDisc,
  Y2kChromeFrame,
  Y2kMaterialToolbar,
  Y2kOrbitalSvg,
  Y2kPillBadge,
  Y2kShell,
  Y2kStarburstSvg,
  type Y2kLocale,
  type Y2kMaterial,
} from "../primitives";

interface CapsuleEdition {
  id: string;
  code: string;
  material: Y2kMaterial;
  shortZh: string;
  shortEn: string;
  titleZh: string;
  titleEn: string;
  price: string;
  stock: string;
  specZh: string;
  specEn: string;
}

const EDITIONS: CapsuleEdition[] = [
  {
    id: "silver-md",
    code: "DRP-001",
    material: "chrome",
    shortZh: "液态银碟版",
    shortEn: "Silver Disc",
    titleZh: "液态银铬 MiniDisc + 反光机能外套",
    titleEn: "Liquid Chrome MiniDisc + Reflective Shell",
    price: "$240",
    stock: "084 / 300",
    specZh: "CNC 拉丝铝碟盒配 3M 银铬热压徽章与 180g 透明双胶碟。",
    specEn: "CNC brushed aluminum sleeve paired with chrome-foil badge and 180g clear vinyl.",
  },
  {
    id: "holo-club",
    code: "DRP-002",
    material: "holo",
    shortZh: "全息箔限定",
    shortEn: "Holo Foil",
    titleZh: "全息虹彩箔护目镜 + 俱乐部黑胶套装",
    titleEn: "Iridescent Holo Visor + Club Vinyl Kit",
    price: "$290",
    stock: "031 / 150",
    specZh: "五段激光全息镀膜曲面镜片，随附编号条形码防伪卡与 VIP 通行证。",
    specEn: "5-band prismatic curved visor bundled with serialized barcode authenticity card.",
  },
  {
    id: "acid-rave",
    code: "DRP-003",
    material: "acid",
    shortZh: "酸性高压版",
    shortEn: "Acid Pack",
    titleZh: "酸性荧光绿合成器面板 + 银铬斜挎包",
    titleEn: "Acid Lime Synth Deck + Chrome Sling",
    price: "$360",
    stock: "019 / 100",
    specZh: "阳极氧化高对比酸性绿面板，黑曜石激光蚀刻刻度，千禧限量编号发行。",
    specEn: "Anodized high-voltage acid panel with obsidian laser-etched markings, numbered run.",
  },
];

export default function Y2kChromeLandingExample({ locale = "zh" }: { locale?: Y2kLocale }) {
  const isZh = locale === "zh";

  const [material, setMaterial] = React.useState<Y2kMaterial>("chrome");
  const [editionId, setEditionId] = React.useState<string>("silver-md");
  const [spinning, setSpinning] = React.useState<boolean>(true);
  const [tickerPaused, setTickerPaused] = React.useState<boolean>(false);
  const [reserved, setReserved] = React.useState<boolean>(false);

  const edition = EDITIONS.find((e) => e.id === editionId) ?? EDITIONS[0];

  const handleSelectEdition = (item: CapsuleEdition) => {
    setEditionId(item.id);
    setMaterial(item.material);
    setReserved(false);
  };

  const tickerItems = isZh
    ? [
        "Y2K CHROME DROP // 2000 限量液态银铬发售开启",
        "HOLOGRAPHIC FOIL EDITION // 全球限量 550 套",
        "ACID LIME #CCFF00 // TOKYO · LONDON · SHANGHAI",
        "180MS METALLIC SHIMMER // 纯矢量无标原创美学",
      ]
    : [
        "Y2K CHROME DROP // 2000 LIMITED LIQUID SILVER RELEASE",
        "HOLOGRAPHIC FOIL EDITION // 550 NUMBERED UNITS WORLDWIDE",
        "ACID LIME #CCFF00 // TOKYO · LONDON · BERLIN",
        "180MS METALLIC SHIMMER // CLEAN-ROOM MILLENNIUM CRAFT",
      ];

  return (
    <Y2kShell className="min-h-[680px]">
      <div className="mx-auto max-w-[1220px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        {/* Top Material Switcher Bar */}
        <Y2kMaterialToolbar
          material={material}
          onMaterialChange={setMaterial}
          locale={locale}
          title={isZh ? "CHROME AUDIO // 2000 胶囊发售" : "CHROME AUDIO // 2000 DROP"}
        />

        {/* Acid Lime Ticker */}
        <Y2kAcidTicker items={tickerItems} paused={tickerPaused} />

        {/* Main Millennium Drop Hero */}
        <Y2kChromeFrame
          code="DROP // 043"
          title={
            isZh
              ? "千禧声波与先锋机能胶囊 · 液态银铬限定"
              : "Millennium Sound & Fashion Capsule · Liquid Chrome Drop"
          }
          material={material}
          headerRight={
            <div className="flex items-center gap-1.5">
              <Y2kButton
                size="sm"
                variant="ghost"
                onClick={() => setTickerPaused((p) => !p)}
              >
                {tickerPaused ? <Play size={12} /> : <Pause size={12} />}
                <span>{isZh ? (tickerPaused ? "启动滚条" : "暂停滚条") : tickerPaused ? "Play Ticker" : "Pause Ticker"}</span>
              </Y2kButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Copy & Capsule Controls */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Y2kPillBadge variant="acid">
                  <Zap size={11} />
                  <span>{isZh ? "千禧首发 2000" : "MILLENNIUM DROP 00"}</span>
                </Y2kPillBadge>
                <Y2kPillBadge variant="pink">
                  <Radio size={11} />
                  <span>138 BPM CLUB AUDIO</span>
                </Y2kPillBadge>
                <Y2kPillBadge variant="outline">{edition.code}</Y2kPillBadge>
              </div>

              <h1 className="y2k-font-display text-2xl leading-[1.08] font-extrabold tracking-[-0.02em] uppercase text-[var(--y2k-ink)] sm:text-4xl">
                {isZh
                  ? "液态银铬与酸性电音胶囊，重铸千禧未来。"
                  : "Liquid Chrome & Acid Sound, Forged for Y2K."}
              </h1>

              <p className="max-w-[58ch] text-xs leading-relaxed text-[var(--y2k-ink-secondary)] sm:text-sm">
                {isZh
                  ? "以多段镜面银铬、全息虹彩箔与高压酸性荧光绿重塑 2000 年独立电音厂牌与先锋服饰联名展台。点击下方版本即时切换液态金属材质与光碟折射。"
                  : "Multi-stop liquid silver chrome, iridescent holographic foil, and high-voltage acid lime unite an independent electronic label drop with avant-garde capsule apparel."}
              </p>

              {/* Edition Selector Pills (explicit short labels, zero slicing) */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {EDITIONS.map((item) => {
                  const active = item.id === edition.id;
                  return (
                    <Y2kButton
                      key={item.id}
                      size="sm"
                      variant={
                        active
                          ? item.material === "holo"
                            ? "holo"
                            : item.material === "acid"
                              ? "acid"
                              : "chrome"
                          : "ghost"
                      }
                      onClick={() => handleSelectEdition(item)}
                    >
                      <Disc3 size={13} />
                      <span>{isZh ? item.shortZh : item.shortEn}</span>
                    </Y2kButton>
                  );
                })}
              </div>

              {/* Active Capsule Detail Strip */}
              <div className="rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-xs font-extrabold text-[var(--y2k-ink)] sm:text-sm">
                      {isZh ? edition.titleZh : edition.titleEn}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--y2k-ink-secondary)]">
                      {isZh ? edition.specZh : edition.specEn}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-0.5">
                    <span className="y2k-font-display text-lg font-extrabold text-[var(--y2k-ink)]">
                      {edition.price}
                    </span>
                    <span className="y2k-font-mono text-[11px] font-bold text-[var(--y2k-acid-ink)]">
                      {isZh ? `余量 ${edition.stock}` : `LEFT ${edition.stock}`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-2.5">
                <Y2kButton
                  size="lg"
                  variant="acid"
                  onClick={() => setReserved(true)}
                >
                  {reserved ? <Check size={15} /> : <Sparkles size={15} />}
                  <span>
                    {reserved
                      ? isZh
                        ? "已锁定抽签资格"
                        : "Drop Slot Locked"
                      : isZh
                        ? "立即锁定限量配额"
                        : "Lock Capsule Slot"}
                  </span>
                </Y2kButton>

                <Y2kButton
                  size="lg"
                  variant="pink"
                  onClick={() => setMaterial((m) => (m === "chrome" ? "holo" : "chrome"))}
                >
                  <ArrowUpRight size={15} />
                  <span>
                    {isZh
                      ? material === "holo"
                        ? "切回液态银铬"
                        : "预览全息箔版本"
                      : material === "holo"
                        ? "Switch to Chrome"
                        : "Preview Holo Foil"}
                  </span>
                </Y2kButton>
              </div>
            </div>

            {/* Right Interactive Holographic Chrome Disc Stage */}
            <div className="min-w-0 lg:col-span-5">
              <div className="relative flex flex-col items-center justify-between gap-4 rounded-2xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface-recessed)] p-5 text-center">
                <div className="flex w-full items-center justify-between gap-2">
                  <Y2kStarburstSvg size={26} variant="acid" />
                  <span className="y2k-font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--y2k-ink-secondary)]">
                    {material === "holo"
                      ? "HOLOGRAPHIC FOIL"
                      : material === "acid"
                        ? "ACID CHROME MIX"
                        : "LIQUID SILVER 999"}
                  </span>
                  <Y2kOrbitalSvg size={28} />
                </div>

                <Y2kChromeDisc
                  material={material}
                  spinning={spinning}
                  size={188}
                  label={edition.code}
                />

                <div className="flex w-full flex-wrap items-center justify-between gap-2 pt-1">
                  <Y2kButton
                    size="sm"
                    variant="chrome"
                    onClick={() => setSpinning((s) => !s)}
                  >
                    {spinning ? <Pause size={12} /> : <Play size={12} />}
                    <span>
                      {spinning
                        ? isZh
                          ? "暂停光碟"
                          : "Pause Disc"
                        : isZh
                          ? "旋转光碟"
                          : "Spin Disc"}
                    </span>
                  </Y2kButton>
                  <Y2kBarcodeStrip code={`TN-043-${edition.code}`} compact />
                </div>
              </div>
            </div>
          </div>
        </Y2kChromeFrame>

        {/* Bottom 3-Column Bento Spec Grid (every child min-w-0) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="min-w-0 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] p-4">
            <div className="flex items-center justify-between gap-2">
              <Y2kPillBadge variant="chrome">FINISH</Y2kPillBadge>
              <Y2kStarburstSvg size={22} variant="chrome" />
            </div>
            <h3 className="y2k-font-display mt-3 text-sm font-extrabold uppercase text-[var(--y2k-ink)]">
              {isZh ? "多段液态银铬电镀" : "Multi-Stop Liquid Chrome"}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--y2k-ink-secondary)]">
              {isZh
                ? "白光高光、冷银灰与 #2e3746 深金属折光腰线精准叠加，彻底告别单调平面灰。"
                : "Sharp white highlights, brushed silver mids, and #2e3746 horizon dips avoid flat dull gray."}
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] p-4">
            <div className="flex items-center justify-between gap-2">
              <Y2kPillBadge variant="holo">AUDIO</Y2kPillBadge>
              <Disc3 size={20} className="text-[var(--y2k-ink)]" />
            </div>
            <h3 className="y2k-font-display mt-3 text-sm font-extrabold uppercase text-[var(--y2k-ink)]">
              {isZh ? "24-bit 无损千禧母带" : "24-Bit Millennium Master"}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--y2k-ink-secondary)]">
              {isZh
                ? "每份胶囊附赠全息激光压制 CD-R 与无损波形码，支持独立厂牌曲目单即时试听。"
                : "Every capsule includes a laser-etched holographic CD-R and lossless waveform unlock key."}
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] p-4">
            <div className="flex items-center justify-between gap-2">
              <Y2kPillBadge variant="pink">VERIFY</Y2kPillBadge>
              <ShieldCheck size={20} className="text-[var(--y2k-pink-ink)]" />
            </div>
            <h3 className="y2k-font-display mt-3 text-sm font-extrabold uppercase text-[var(--y2k-ink)]">
              {isZh ? "序列条码防伪封印" : "Serialized Barcode Seal"}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--y2k-ink-secondary)]">
              {isZh
                ? "每件限量单品均绑定唯一条形码与 VIP 通行证密钥，支持全息防伪标实时核验。"
                : "Each numbered drop carries a unique barcode seal synced to your VIP cyber-pass credential."}
            </p>
          </div>
        </div>
      </div>
    </Y2kShell>
  );
}
