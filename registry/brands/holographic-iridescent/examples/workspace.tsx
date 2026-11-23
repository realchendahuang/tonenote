import { RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  HlgAngleSwitcher,
  HlgAuthSeal,
  HlgBadge,
  HlgButton,
  HlgIcon,
  HlgInput,
  HlgPrismCard,
  HlgTabs,
  hlgAngleClass,
  type HlgAngleId,
  type HlgBadgeTone,
  type HlgLocale,
  type HlgSealState,
} from "../primitives";

type StatusFilter = "all" | HlgSealState;

interface SealCertificate {
  id: string;
  serial: string;
  title: { zh: string; en: string };
  substrate: string;
  peakNm: number;
  refractiveIndex: number;
  state: HlgSealState;
  tone: HlgBadgeTone;
  statusLabel: { zh: string; en: string };
  note: { zh: string; en: string };
}

const CERTIFICATES: SealCertificate[] = [
  {
    id: "crt-1",
    serial: "SPC-200-01",
    title: { zh: "黑曜石冕玻璃棱镜主印", en: "Obsidian Crown Master Seal" },
    substrate: "BK7-TiO2",
    peakNm: 485,
    refractiveIndex: 1.54,
    state: "verified",
    tone: "mint",
    statusLabel: { zh: "真品核验", en: "VERIFIED" },
    note: {
      zh: "45° 入射角下呈稳定 485 nm 棱镜青主峰，微缩扭索纹相位吻合度 99.94%。",
      en: "Produces crisp 485 nm prism-cyan Bragg peak at 45 deg with 99.94% guilloché phase match.",
    },
  },
  {
    id: "crt-2",
    serial: "SPC-200-04",
    title: { zh: "蛋白石石英薄膜防伪箔", en: "Opal Quartz Interference Foil" },
    substrate: "SiO2-Opal",
    peakNm: 618,
    refractiveIndex: 1.46,
    state: "verified",
    tone: "opal",
    statusLabel: { zh: "真品核验", en: "VERIFIED" },
    note: {
      zh: "多层二氧化硅纳米球体阵列折射温和蛋白石玫光，适配亮色雪花石膏档案证照。",
      en: "Multi-layer silica opal lattice refracts delicate rose bands calibrated for pearl certificates.",
    },
  },
  {
    id: "crt-3",
    serial: "SPC-200-09",
    title: { zh: "虹彩紫光栅衍射标尺", en: "Iris Violet Grating Standard" },
    substrate: "ZnS-Iris",
    peakNm: 432,
    refractiveIndex: 1.66,
    state: "refracting",
    tone: "warn",
    statusLabel: { zh: "色散标定", en: "REFRACTING" },
    note: {
      zh: "1,200 线/毫米微刻光栅正在进行二次偏振角度回归校验，预计 40 秒内封签。",
      en: "1,200 grooves/mm micro-grating undergoing secondary polarization regression before mint seal.",
    },
  },
  {
    id: "crt-4",
    serial: "SPC-200-14",
    title: { zh: "双面珠光雪花石膏认证章", en: "Dual-Face Pearl Alabaster Stamp" },
    substrate: "Al2O3-MgF2",
    peakNm: 512,
    refractiveIndex: 1.58,
    state: "verified",
    tone: "prism",
    statusLabel: { zh: "真品核验", en: "VERIFIED" },
    note: {
      zh: "蓝宝石氧化铝抗反射镀膜结合翡翠色散边，专供高照度展陈柜强光检验。",
      en: "Sapphire oxide anti-glare coat with mint edge dispersion designed for sunlit exhibition audits.",
    },
  },
  {
    id: "crt-5",
    serial: "SPC-200-19",
    title: { zh: "异常偏振铋晶实验箔", en: "Anomalous Bismuth Test Foil" },
    substrate: "Bi2O3-Lab",
    peakNm: 668,
    refractiveIndex: 1.84,
    state: "quarantined",
    tone: "danger",
    statusLabel: { zh: "已隔离", en: "QUARANTINED" },
    note: {
      zh: "镀膜厚度公差偏移 +28 nm 导致色散主峰越界红移，已转入隔离仓等待重镀。",
      en: "Film thickness drifted +28 nm causing red-shifted diffraction peak; quarantined for recoating.",
    },
  },
];

export default function HolographicIridescentWorkspace({ locale = "zh" }: { locale?: HlgLocale }) {
  const isZh = locale === "zh";
  const [angle, setAngle] = React.useState<HlgAngleId>("prism");
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("crt-1");

  const filtered = CERTIFICATES.filter((c) => {
    const matchStatus = statusFilter === "all" || c.state === statusFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      q.length === 0 ||
      c.serial.toLowerCase().includes(q) ||
      c.substrate.toLowerCase().includes(q) ||
      c.title.zh.toLowerCase().includes(q) ||
      c.title.en.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const activeCert = filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? CERTIFICATES[0];

  const handleReset = () => {
    setStatusFilter("all");
    setQuery("");
    setSelectedId("crt-1");
  };

  return (
    <div className={`hlg-root ${hlgAngleClass(angle)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <HlgPrismCard active shimmer>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="hlg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                SPECTRA-200 // HOLOGRAPHIC SEAL REGISTRY
              </div>
              <h1 className="hlg-display mt-1 text-[22px] font-bold text-[var(--hlg-ink)] sm:text-[26px]">
                {isZh ? "全息光学认证印章与箔材台账" : "Holographic Seal & Foil Certificate Ledger"}
              </h1>
            </div>
            <HlgAngleSwitcher angle={angle} onChange={setAngle} locale={locale} />
          </div>
        </HlgPrismCard>

        {/* Filter Controls */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <HlgTabs
            value={statusFilter}
            onChange={setStatusFilter}
            items={[
              { id: "all", label: isZh ? "全部印章" : "ALL" },
              { id: "verified", label: isZh ? "真品核验" : "VERIFIED" },
              { id: "refracting", label: isZh ? "色散标定" : "REFRACTING" },
              { id: "quarantined", label: isZh ? "已隔离" : "QUARANTINED" },
            ]}
          />
          <div className="flex min-w-0 flex-1 items-end gap-2 md:max-w-[360px]">
            <div className="min-w-0 flex-1">
              <HlgInput
                id="hlg-cert-search"
                label={isZh ? "检索编号或基底" : "SEARCH SERIAL OR SUBSTRATE"}
                placeholder={isZh ? "例如 SPC-200-01 / BK7" : "e.g. SPC-200-01 / BK7"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <HlgButton variant="outline" onClick={handleReset} className="shrink-0">
              <HlgIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "复位" : "RESET"}</span>
            </HlgButton>
          </div>
        </div>

        {/* Split Ledger Table + Live Seal Inspector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <HlgPrismCard>
              {filtered.length === 0 ? (
                <div className="hlg-chamber flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <HlgIcon icon={Search} size="lg" className="text-[var(--hlg-ink-muted)]" />
                  <div className="hlg-display text-[16px] font-bold text-[var(--hlg-ink)]">
                    {isZh ? "未找到匹配的光学认证印章" : "No Matching Optical Seals"}
                  </div>
                  <p className="max-w-[40ch] text-[13px] text-[var(--hlg-ink-muted)]">
                    {isZh
                      ? "当前状态筛选或关键词未命中任何全息证书批次，点击复位恢复全部台账。"
                      : "No holographic seal batch matches the current filter or query. Reset to view all certificates."}
                  </p>
                  <HlgButton variant="primary" onClick={handleReset}>
                    {isZh ? "复位筛选条件" : "Reset Filters"}
                  </HlgButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[var(--hlg-border)]">
                        <th className="hlg-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                          SERIAL
                        </th>
                        <th className="hlg-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                          {isZh ? "印章名称" : "SPECIMEN"}
                        </th>
                        <th className="hlg-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                          {isZh ? "基底" : "COAT"}
                        </th>
                        <th className="hlg-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                          {isZh ? "主峰" : "PEAK"}
                        </th>
                        <th className="hlg-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                          n
                        </th>
                        <th className="hlg-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                          {isZh ? "状态" : "STATUS"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((cert) => {
                        const selected = cert.id === activeCert.id;
                        return (
                          <tr
                            key={cert.id}
                            onClick={() => setSelectedId(cert.id)}
                            className={`hlg-transition cursor-pointer border-b border-[var(--hlg-border-faint)] ${
                              selected
                                ? "bg-[var(--hlg-bg-active)]"
                                : "hover:bg-[var(--hlg-bg-surface)]"
                            }`}
                          >
                            <td className="hlg-mono px-3 py-2.5 text-[12px] font-bold text-[var(--hlg-angle-text)]">
                              {cert.serial}
                            </td>
                            <td className="px-3 py-2.5 text-[13px] font-semibold text-[var(--hlg-ink)]">
                              {cert.title[isZh ? "zh" : "en"]}
                            </td>
                            <td className="hlg-mono px-3 py-2.5 text-[11.5px] text-[var(--hlg-ink-sub)]">
                              {cert.substrate}
                            </td>
                            <td className="hlg-mono px-3 py-2.5 text-[12px] font-semibold text-[var(--hlg-ink)]">
                              {cert.peakNm} nm
                            </td>
                            <td className="hlg-mono px-3 py-2.5 text-[12px] text-[var(--hlg-ink-sub)]">
                              {cert.refractiveIndex.toFixed(2)}
                            </td>
                            <td className="px-3 py-2.5">
                              <HlgBadge tone={cert.tone}>
                                {cert.statusLabel[isZh ? "zh" : "en"]}
                              </HlgBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </HlgPrismCard>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <HlgPrismCard active shimmer>
              <HlgAuthSeal
                serial={activeCert.serial}
                peakNm={activeCert.peakNm}
                refractiveIndex={activeCert.refractiveIndex}
                state={activeCert.state}
                locale={locale}
              />
              <div className="mt-4 space-y-2 border-t border-[var(--hlg-border-faint)] pt-3.5">
                <div className="hlg-display text-[16px] font-bold text-[var(--hlg-ink)]">
                  {activeCert.title[isZh ? "zh" : "en"]}
                </div>
                <p className="text-[13px] leading-[1.6] text-[var(--hlg-ink-sub)]">
                  {activeCert.note[isZh ? "zh" : "en"]}
                </p>
              </div>
            </HlgPrismCard>
          </div>
        </div>
      </div>
    </div>
  );
}
