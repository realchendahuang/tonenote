import { ArrowRight, Check, Eye, Leaf, Radar, ShieldCheck, Wind } from "lucide-react";
import * as React from "react";
import {
  HavenCompassMark,
  SanctuaryCabinSchematic,
  VlvBadge,
  VlvButton,
  VlvIcon,
  VlvPanel,
  VlvSafetyTile,
} from "../primitives";

type AtmosphereKey = "birch" | "wool" | "fjord";

interface CabinAtmosphere {
  id: AtmosphereKey;
  name: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  materialNote: { zh: string; en: string };
  swatchVar: string;
  surfaceMode: "birch" | "elevated" | "default";
}

const ATMOSPHERES: CabinAtmosphere[] = [
  {
    id: "birch",
    name: { zh: "北欧浅色白桦", en: "Nordic Birch" },
    subtitle: {
      zh: "FSC 认证天然漂白白桦饰板与暖燕麦织物",
      en: "FSC-certified light birch wood & warm oatmeal weave",
    },
    materialNote: {
      zh: "柔和散射北方冬日微光，消除座舱反光疲劳，营造如瑞典起居室般的温暖松弛感。",
      en: "Diffuses low winter daylight gently without windshield glare, echoing a tranquil Swedish living room.",
    },
    swatchVar: "var(--vlv-surface-birch)",
    surfaceMode: "birch",
  },
  {
    id: "wool",
    name: { zh: "高定再生羊毛", en: "Tailored Wool" },
    subtitle: {
      zh: "30% 责任认证羊毛与 70% 再生聚酯混纺",
      en: "30% responsibly sourced wool & 70% recycled textile",
    },
    materialNote: {
      zh: "四季恒温透气触感，零动物皮革工艺，以克制灰米编织纹理承载静奢环保承诺。",
      en: "Naturally breathable across Nordic winters and summers, crafted leather-free with tactile woven calm.",
    },
    swatchVar: "var(--vlv-surface-wool)",
    surfaceMode: "elevated",
  },
  {
    id: "fjord",
    name: { zh: "午夜峡湾板岩", en: "Fjord Slate" },
    subtitle: {
      zh: "低反射深海板岩饰面与北欧蓝柔和氛围线",
      en: "Low-glare fjord slate finish with quiet Nordic Blue accent",
    },
    materialNote: {
      zh: "面向夜间长途巡航的低眩光座舱配色，让驾驶者视线自然聚焦前方道路与 LiDAR 静默守护。",
      en: "Tuned for serene night touring, minimizing interior reflections so eyes stay effortlessly on the road.",
    },
    swatchVar: "var(--vlv-surface-elevated)",
    surfaceMode: "default",
  },
];

export default function VolvoNordicLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [atmosphereId, setAtmosphereId] = React.useState<AtmosphereKey>("birch");
  const [lidarPreview, setLidarPreview] = React.useState(true);
  const [booked, setBooked] = React.useState(false);
  const [booking, setBooking] = React.useState(false);

  const atmosphere = ATMOSPHERES.find((item) => item.id === atmosphereId) ?? ATMOSPHERES[0];

  const handleBookDrive = () => {
    setBooking(true);
    window.setTimeout(() => {
      setBooking(false);
      setBooked(true);
    }, 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--vlv-bg)",
        color: "var(--vlv-ink)",
        fontFamily: "var(--vlv-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6 lg:p-8"
    >
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Quiet Scandinavian Top Bar */}
        <header
          style={{ borderColor: "var(--vlv-divider)" }}
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <HavenCompassMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--vlv-font-mono)", color: "var(--vlv-ink)" }}
                className="text-[12px] font-semibold tracking-[0.16em] uppercase"
              >
                SKANDIA HAVEN
              </div>
              <div style={{ color: "var(--vlv-ink-muted)" }} className="text-[11.5px]">
                {isZh ? "SH-90 Sanctuary · 纯电静奢旗舰" : "SH-90 Sanctuary · Electric Flagship"}
              </div>
            </div>
          </div>

          <nav
            aria-label={isZh ? "主导航" : "Primary navigation"}
            className="hidden items-center gap-6 text-[13px] font-medium md:flex"
            style={{ color: "var(--vlv-ink-secondary)" }}
          >
            <span style={{ color: "var(--vlv-ink)" }} className="font-semibold">
              {isZh ? "纯电车型" : "Our Cars"}
            </span>
            <span>{isZh ? "SafeSpace 安全" : "SafeSpace"}</span>
            <span>{isZh ? "循环材质" : "Sustainability"}</span>
            <span>{isZh ? "车主服务" : "Owners"}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <VlvBadge tone="safe" dot>
              {isZh ? "SafeSpace 4.2 标配" : "SafeSpace 4.2 Standard"}
            </VlvBadge>
            <VlvButton variant="primary" size="sm" loading={booking} onClick={handleBookDrive}>
              <span>
                {booked
                  ? isZh
                    ? "已预约静谧试驾"
                    : "Test Drive Reserved"
                  : isZh
                    ? "预约试驾"
                    : "Book a Calm Drive"}
              </span>
              <VlvIcon icon={booked ? Check : ArrowRight} size="xs" />
            </VlvButton>
          </div>
        </header>

        {/* Generous Editorial Hero */}
        <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <VlvBadge tone="primary" mono>
                SCANDINAVIAN SANCTUARY
              </VlvBadge>
              <VlvBadge tone="birch">
                {isZh ? "北欧白桦 · 循环羊毛" : "Nordic Birch · Tailored Wool"}
              </VlvBadge>
            </div>

            <div className="space-y-4">
              <h1
                style={{ fontFamily: "var(--vlv-font-serif)" }}
                className="text-[32px] leading-[1.12] font-medium tracking-[-0.02em] sm:text-[42px]"
              >
                {isZh ? "以人为本的北欧静谧护航。" : "Calm safety, designed around people."}
              </h1>
              <p
                style={{ color: "var(--vlv-ink-secondary)" }}
                className="max-w-[54ch] text-[14.5px] leading-[1.72]"
              >
                {isZh
                  ? "真正的豪华从不喧嚣。SH-90 Sanctuary 将车顶 250 米 LiDAR 主动感知、CleanZone 林间级座舱空气净化与天然白桦羊毛工艺融为一体，以低认知负荷界面护送每一次家庭启程。"
                  : "Quiet luxury never competes for your attention. The SH-90 Sanctuary unites 250 m roof LiDAR sensing, CleanZone air purification, and natural birch and wool craft in an interface engineered for eyes in motion."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <VlvButton variant="primary" size="lg" loading={booking} onClick={handleBookDrive}>
                <span>{isZh ? "探索 SafeSpace 守护体系" : "Explore SafeSpace Protection"}</span>
                <VlvIcon icon={ArrowRight} size="sm" />
              </VlvButton>
              <VlvButton variant="birch" size="lg" onClick={() => setLidarPreview((prev) => !prev)}>
                <VlvIcon icon={Radar} size="sm" />
                <span>
                  {lidarPreview
                    ? isZh
                      ? "隐藏 LiDAR 感知弧"
                      : "Hide LiDAR Arc"
                    : isZh
                      ? "显示 LiDAR 感知弧"
                      : "Show LiDAR Arc"}
                </span>
              </VlvButton>
            </div>
          </div>

          {/* Right: Editorial Cabin Atmosphere & Silhouette Stage */}
          <div className="min-w-0 lg:col-span-6">
            <VlvPanel
              surface={atmosphere.surfaceMode}
              eyebrow={isZh ? "座舱材质与安全形态" : "CABIN ATMOSPHERE & SILHOUETTE"}
              title={isZh ? atmosphere.name.zh : atmosphere.name.en}
              serifTitle
              action={
                <VlvBadge tone={lidarPreview ? "safe" : "neutral"} dot mono>
                  {lidarPreview ? "LIDAR 250M" : "STANDBY"}
                </VlvBadge>
              }
            >
              <div className="space-y-5">
                <div
                  style={{
                    backgroundColor: "var(--vlv-bg)",
                    borderColor: "var(--vlv-border)",
                    borderRadius: "var(--vlv-radius-md)",
                  }}
                  className="border px-3 py-4"
                >
                  <SanctuaryCabinSchematic atmosphere={atmosphere.id} lidarActive={lidarPreview} />
                </div>

                {/* Atmosphere Selector Pills */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {ATMOSPHERES.map((item) => {
                    const active = item.id === atmosphere.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setAtmosphereId(item.id)}
                        style={{
                          backgroundColor: active ? "var(--vlv-surface)" : "transparent",
                          borderColor: active ? "var(--vlv-primary)" : "var(--vlv-border-strong)",
                          borderRadius: "var(--vlv-radius-md)",
                        }}
                        className="vlv-glide vlv-focus flex cursor-pointer items-center gap-2.5 border p-2.5 text-left"
                      >
                        <span
                          style={{
                            backgroundColor: item.swatchVar,
                            borderColor: "var(--vlv-border-strong)",
                          }}
                          className="h-5 w-5 shrink-0 rounded-full border"
                          aria-hidden="true"
                        />
                        <span
                          style={{ color: "var(--vlv-ink)" }}
                          className="truncate text-[12.5px] font-medium"
                        >
                          {isZh ? item.name.zh : item.name.en}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p
                  style={{ color: "var(--vlv-ink-secondary)" }}
                  className="text-[13px] leading-[1.65]"
                >
                  {isZh ? atmosphere.materialNote.zh : atmosphere.materialNote.en}
                </p>
              </div>
            </VlvPanel>
          </div>
        </section>

        {/* Three Calm Safety & Sustainability Pillars */}
        <section className="grid gap-4 sm:grid-cols-3">
          <VlvSafetyTile
            eyebrow={isZh ? "主动安全盾 · LIDAR" : "SAFESPACE · LIDAR"}
            value="250"
            unit="m"
            tone="safe"
            statusLabel={isZh ? "全天候守护" : "ACTIVE"}
            caption={
              isZh
                ? "暗夜无路灯环境下亦可提前识别前方静止障碍与行人，为温和制动预留充裕时间。"
                : "Detects unlit obstacles and pedestrians ahead at highway speeds for calm, early deceleration."
            }
          />
          <VlvSafetyTile
            eyebrow={isZh ? "洁净呼吸 · CLEANZONE" : "CLEANZONE · AIR"}
            value="95"
            unit="%"
            tone="primary"
            statusLabel="PM2.5"
            caption={
              isZh
                ? "高效拦截超细颗粒物与北欧春季花粉，让车舱始终维持如峡湾清晨般的洁净空气。"
                : "Filters up to 95% of airborne particulates and allergens for crisp fjord-like cabin air."
            }
          />
          <VlvSafetyTile
            eyebrow={isZh ? "循环材料 · CIRCULARITY" : "CIRCULAR MATERIALS"}
            value="48"
            unit="kg"
            tone="birch"
            statusLabel={isZh ? "再生纤维" : "RECYCLED"}
            caption={
              isZh
                ? "整车使用回收 PET、生物基材料与天然白桦饰面，践行全生命周期气候安全承诺。"
                : "Recycled polymers, bio-attributed finishes, and FSC birch advance circular climate care."
            }
          />
        </section>

        {/* Quiet Footer Strip */}
        <footer
          style={{
            backgroundColor: "var(--vlv-surface)",
            borderColor: "var(--vlv-border)",
            borderRadius: "var(--vlv-radius-lg)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border px-5 py-4"
        >
          <div
            className="flex flex-wrap items-center gap-4 text-[12.5px]"
            style={{ color: "var(--vlv-ink-secondary)" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <VlvIcon icon={ShieldCheck} size="xs" />
              {isZh ? "以人为本安全传承" : "Human-Centric Safety"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <VlvIcon icon={Eye} size="xs" />
              {isZh ? "一瞥可读低干扰座舱" : "Eyes-in-Motion HMI"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <VlvIcon icon={Wind} size="xs" />
              {isZh ? "CleanZone 空气守护" : "CleanZone Air"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <VlvIcon icon={Leaf} size="xs" />
              {isZh ? "零真皮白桦羊毛内饰" : "Leather-Free Birch Cabin"}
            </span>
          </div>
          <span
            style={{ color: "var(--vlv-ink-muted)", fontFamily: "var(--vlv-font-mono)" }}
            className="text-[11px]"
          >
            SH-90 SANCTUARY · GOTEBORG STUDIO
          </span>
        </footer>
      </div>
    </div>
  );
}
